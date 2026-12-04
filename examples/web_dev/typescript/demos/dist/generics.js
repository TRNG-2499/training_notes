"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function wrapInArray(value) {
    return [value];
}
let numberArray = wrapInArray(5);
let stringArray = wrapInArray("hello");
let explicitArray = wrapInArray(true);
function wrapInArrayUnsafe(value) {
    return [value];
}
let badResult = wrapInArrayUnsafe("hello");
let goodResult = wrapInArray("hello");
function pairValues(first, second) {
    return [first, second];
}
let pair = pairValues("age", 27);
//# sourceMappingURL=generics.js.map