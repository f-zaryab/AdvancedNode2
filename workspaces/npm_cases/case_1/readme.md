# NPM: Case 1

- After creating the stated folder structure, run npm install from the root folder (case_1 in this case).
- This will create a common node_modules folder with module_a and module_b as its contents.
- Node modules are not created for each module but just one node_module folder is created above all the packages: this is called **Hoisting**. If any external package is installed in any module, this would be hoisted in those modules and each seperate repo would make use of it based on registry in package.json.
- But if two different versions of same package are installed in different module, a local node_module would be generated in the respective project where that external module is installed. Try installing different versions of axios at each project.
- Any package that you dont want to be hoisted can be defined in package.json in nohoist array.
- Now run: node packages/module_a and then: node packages/module_b. These will simply print consoles in each module.
- Now uncomment require line in module a and then run again; will see consoles of both the modules

## Running Scripts

```
# Executing modules files from root
node packages/module_a
node packages/module_b

npm run start:a
npm run start:b

# Executing bin files (3 different methods all from the root)
node packages/module_a/index2.js
npx greet
npm run hello-bin
```

These child repos can be linked to main workspace repo.
Add following scripts in module-a and module-b package.json

```
"scripts": {
    "start": "node index.js"
}
```

Then add the following script into main package.json:

```
"private": true,
"workspaces": ["packages/*"],
"scripts": {
    "start:a": "npm run start -w module_a",
    "start:b": "npm run start -w module_b",
    "start:all": "npm run start --workspaces"
}
```

### Useful workspace commands

```
Command                                     Purpose
npm ls --workspaces                         List workspaces
npm install express -w module_a             Install a dependency in module A
npm install module_a -w module_b            Add module A as a dependency of module B
npm run test -w module_a                    Run tests in module A
npm run test --workspaces                   Run tests across all workspaces
```

## What are bins?

The bin property exposes a JavaScript file as a command-line executable (CLI command).

```
# in packge.json

"bin": {
  "greet": "./index.js"
}
```

The target JavaScript file should start with a shebang specifying the interpreter:

```
#!/usr/bin/env node

console.log("Hello World!");
```

When npm install is executed, npm reads the bin property and creates executable wrappers inside node_modules/.bin/.

```
File            Purpose
greet           Bash / Git Bash
greet.cmd       Windows Command Prompt
greet.ps1       PowerShell
```

These are plain-text, shell-specific wrapper scripts, not compiled binaries. On Linux and macOS, npm generally creates symbolic links instead. npm does not compile JavaScript into binaries. It generates executable wrappers or links that allow JavaScript files to be executed as CLI commands using the Node.js runtime.
