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
