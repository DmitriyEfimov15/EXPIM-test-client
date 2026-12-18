import ts from "typescript-eslint";
const layers = ["shared", "entities", "features", "widgets", "pages", "app"];
export default [
  ...ts.configs.recommended,
  {
    files: ["src/**/*.ts", "src/**/*.tsx"],
    plugins: {
      fsd: {
        rules: {
          boundary: {
            create(ctx) {
              return {
                ImportDeclaration(node) {
                  const [layer, slice] = ctx.filename
                    .split("/src/")
                    .pop()
                    .split("/");
                  if (layer === "main.tsx" && node.source.value === "./app")
                    return;
                  const path = node.source.value;
                  if (path.startsWith("@/") || path.startsWith(".")) {
                    const [target, name, ...rest] = path.startsWith("@/")
                      ? path.slice(2).split("/")
                      : new URL(path, "file://" + ctx.filename).pathname
                          .split("/src/")
                          .pop()
                          .split("/");
                    if (
                      layers.indexOf(target) > layers.indexOf(layer) ||
                      (target === layer &&
                        slice !== name &&
                        !["app", "shared"].includes(layer)) ||
                      (target !== layer && rest.length)
                    )
                      ctx.report({ node, message: "Нарушена граница FSD" });
                  }
                },
              };
            },
          },
        },
      },
    },
    rules: { "fsd/boundary": "error" },
  },
];
