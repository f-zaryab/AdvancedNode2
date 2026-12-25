# Prototype Pattern

The Prototype Pattern is a creational design pattern that allows you to create new objects by cloning existing objects rather than constructing them from scratch.

The existing object acts as a prototype or template for creating new objects.

## The Problem

Lets say we have a class and associcated methods and variables associated with it.

```
export class Customer {
  constructor(name = "no name") {
    this._name = name;
    this._cartItems = [];
  }

  set name(value) {
    this._name = value;
  }

  get name() {
    return this._name;
  }

  get cartItems() {
    return this._cartItems.join(",");
  }

  addItemToList(item) {
    this._cartItems.push(item);
  }
}

```

Now lets say for every customer, we need to perform certain methods e.g. addToCart. Problem is that for each customer, we need to repeat the same steps.

```
import { Customer } from "./Customer.js";

console.log("------------- Customer: Harry ----------------");
let harry = new Customer("Harry Potter");
harry.addItemToList("item-1");
harry.addItemToList("item-2");
harry.addItemToList("item-3");
harry.addItemToList("item-4");
harry.addItemToList("wand");
console.log(`${harry._name}: ${harry._cartItem}`);

console.log("\n------------- Customer: Ron ----------------");
let ron = new Customer("Ron Weasley");
ron.addItemToList("item-1");
ron.addItemToList("item-2");
ron.addItemToList("item-3");
ron.addItemToList("item-4");
harry.addItemToList("cloak");
console.log(`${ron._name}: ${ron._cartItem}`);

```

First four items are repeated items, only last item is different for each customer.

## The Solution

Add a clone method in the main class:

```
export class Customer {
  constructor(name = "no name") {
    this._name = name;
    this._cartItems = [];
  }

  set name(value) {
    this._name = value;
  }

  get name() {
    return this._name;
  }

  get cartItems() {
    return this._cartItems.join(",");
  }

  addItemToList(item) {
    this._cartItems.push(item);
  }

  // ----------- Implementing Prototype Pattern ------------//
  // Adding this method to implement prototype pattern
  clone() {
    var proto = Object.getPrototypeOf(this);
    var cloned = Object.create(proto);

    cloned._name = this._name;
    cloned._cartItems = [...this._cartItems];

    return cloned;
  }
}

```

Define a basePrototyp, which encapsulate repititve actions:

```
import { Customer } from "./Customer.js";

const base_prototype = new Customer();

base_prototype.addItemToList("item-1");
base_prototype.addItemToList("item-2");
base_prototype.addItemToList("item-3");
base_prototype.addItemToList("item-4");

export default base_prototype;
```

Then use that base prototype for creating new object's instance:

```
import { Customer } from "./Customer.js";
import base_prototype from "./base_prototype.js";

console.log("------------- Customer: Harry ----------------");
let harry = new Customer("Harry Potter");
// Repititive actions
harry.addItemToList("item-1");
harry.addItemToList("item-2");
harry.addItemToList("item-3");
harry.addItemToList("item-4");
// unique actions
harry.addItemToList("wand");
console.log(`${harry._name}: ${harry._cartItems}`);

console.log("\n------------- Customer: Ron ----------------");
let ron = new Customer("Ron Weasley");
// Repititive actions
ron.addItemToList("item-1");
ron.addItemToList("item-2");
ron.addItemToList("item-3");
ron.addItemToList("item-4");
// unique actions
ron.addItemToList("cloak");
console.log(`${ron._name}: ${ron._cartItems}`);

console.log("\n------------- Customer: Snape ----------------");
const snape = base_prototype.clone();
snape.name = "Snape";
snape.addItemToList("potions");
console.log(`${snape.name}: ${snape.cartItems}`);
```
