import { Customer } from "./Customer.js";

const base_prototype = new Customer();

base_prototype.addItemToList("item-1");
base_prototype.addItemToList("item-2");
base_prototype.addItemToList("item-3");
base_prototype.addItemToList("item-4");

export default base_prototype;
