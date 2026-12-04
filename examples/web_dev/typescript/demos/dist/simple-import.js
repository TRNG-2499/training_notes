"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const module_1 = require("./myModule/module");
console.log(module_1.myData);
const module_2 = __importDefault(require("./myModule/module"));
(0, module_1.sayHello)();
const emp = new module_2.default(101, "Joseph");
const empDetails = emp.getDetails();
console.log(empDetails);
//# sourceMappingURL=simple-import.js.map