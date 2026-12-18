import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { format, parseISO, isValid } from "date-fns";
import { ru } from "date-fns/locale/ru";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverTrigger, PopoverContent } from "./popover";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./select";
type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};
export function DatePicker({
  label,
  value,
  onChange,
  clearable = false,
}: { clearable?: boolean } & Props) {
  const [open, setOpen] = useState(false);
  const day = isValid(parseISO(value)) ? parseISO(value) : undefined;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          className="picker"
          variant="outline"
          aria-label={label}
        >
          <CalendarDays />
          {day ? format(day, "dd.MM.yyyy") : label}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-0"
        align="start"
        collisionPadding={10}
      >
        <Calendar
          mode="single"
          locale={ru}
          selected={day}
          defaultMonth={day}
          autoFocus
          onSelect={(d) => {
            if (d) onChange(format(d, "yyyy-MM-dd"));
            setOpen(false);
          }}
        />
        {clearable && value && (
          <Button
            type="button"
            className="w-full"
            variant="ghost"
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
          >
            Очистить дату
          </Button>
        )}
      </PopoverContent>
    </Popover>
  );
}
export function Choice({
  label,
  value,
  onChange,
  items,
  all,
}: Props & { items: Record<number, string>; all?: string }) {
  return (
    <Select
      value={value || "all"}
      onValueChange={(v) => onChange(v === "all" ? "" : v)}
    >
      <SelectTrigger className="picker" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="start">
        {all && <SelectItem value="all">{all}</SelectItem>}
        {Object.entries(items).map(([v, n]) => (
          <SelectItem key={v} value={v}>
            {n}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
