# How Node and C++ interact

Whenver a code is written in JS/Node e.g. fs.readFile (fs is a node module), that module process values and prepares relevant data to pass on. That data then crosses a connecting bridge which is actually V8 (Node uses V8's C++ APIs to expose native C++ functions to its JS/Node layer). The actual computation then happens in C++ code.
If that code is async, libuv manages this process as it has access to underlying OS system and therefore can performs async task, away from main thread.

**Execution Loop**

```
Your JavaScript code
fs.readFile()
        |
        v
Node.js JavaScript implementation: Validates arguments and prepares the request
        |
        v
Node.js native bindings (using V8 APIs): Pass JavaScript arguments to C++ functions
        |
        v
Node.js C++ implementation: Native file system functionality
        |
        v
libuv: Manages asynchronous file system operations
        |
        v
Operating system: Performs the actual file reading
```

Once the operation completes, Node.js uses V8 APIs to pass the result back to JavaScript and invoke your callback.

Who is responsible for what?

- V8: Provides APIs to enable JavaScript–C++ communication.
- Node.js: Implements the bridge using those APIs.
- libuv: Facilitates asynchronous file system operations.
- Operating system: Reads the actual file.

In terms of node library on npm:

```
Javascript code we write
        |
        v
Node's JS side (lib folder in Node Repo)
<Node lib: JS side>
        |
        v
process.binding(): Connects JS and C++ functions
        |
        v
V8: Converts values between JS and C++ world
        |
        v
Node C++ side (src folder in Node Repo)
<Node lib: C++ side>
        |
        v
libuv: Gives node easy access to underlying OS
```
