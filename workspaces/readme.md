# Workspaces

## MonoRepo

A monorepo or a mono repository is a single repository that stores all of the code and assets for all of your projects, rather than each product or library being stored in its own source control. This allows you to develop, test and deploy all of your projects and their dependencies simultaneously with everything using the latest iteration of everything else.

For example, imagine that you're developing a product and you have built a small library with helpful functionality used by your product. Now you want to add a new feature to your product, which requires you to update your library. Using a monorepo you can make all the required changes at the same time and test the changes instantly, allowing you to catch potential bugs or issues early. When the modifications are complete, you can then release your product and your library simultaneously.

- **Monorepo package organiztion system**
- **Automatic Symlinking and availability**
- **Optimised dependencies with hoisting**

Important term: symlink

```
Repository/
├── Application A/
├── Application B/
├── Library A/
├── Library B/
|
├── package.json
└── pnpm-workspace.yaml
```

## Module Resolution

Node relias on importing and exporting functions in a file, called module. Due this behavior, a program can be broken into smaller chunks. But how does node search for imported module?
It checkes in the current sibiling directory, if not found, then checks for parent directory. If that parent directory also have node_modules, it searches inside it. If found, okay otherwise it moves one step up again into parent directoy. This recursive approach is executed until module is found or it has run out of parent or node-module directories.

## Further Readings

For further readings, check readme in npm_case > case_1 > readme.md
