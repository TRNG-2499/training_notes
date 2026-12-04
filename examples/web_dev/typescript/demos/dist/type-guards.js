"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isString(input) {
    return typeof input === "string";
}
function checkValue(value) {
    if (isString(value)) {
        console.log("value is a string");
        value.toUpperCase();
    }
    else {
        console.log("value was a number");
        value * 10;
    }
}
function printValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value * 15);
    }
}
class Dog {
    bark() {
        console.log("Woof!");
    }
}
class Cat {
    meow() {
        console.log("Meow!");
    }
}
function makeSound(animal) {
    if (animal instanceof Dog) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
function operate(vehicle) {
    if ("wheels" in vehicle) {
        vehicle.drive();
    }
    else {
        vehicle.sail();
    }
}
//# sourceMappingURL=type-guards.js.map