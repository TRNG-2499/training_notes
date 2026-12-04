"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let isActive = true;
let hasPermission = false;
let age = 27;
let price = 19.99;
let hexValue = 0xff;
let binaryValue = 0b1010;
let octalValue = 0o744;
console.log(hexValue, binaryValue, octalValue);
let firstName = "Joseph";
let lastName = 'Highe';
let fullName = `${firstName} ${lastName}`;
let greeting = `Hello, ${fullName}! You are ${age} years old.`;
let notAssignedYet = undefined;
let emptyValue = null;
let flexibleValue = "this could be a string...";
flexibleValue = 42;
flexibleValue = true;
function sayHello() {
    console.log("Hello");
}
function addNumbers(a, b) {
    return a + b;
}
let sum = addNumbers(5, 10);
let scores = [90, 85, 77];
let names = ["Alice", "Bob", "Carol"];
let person = ["Abby", 27];
person = ["Joseph", 55];
person = ["String", 100];
let multiTuple;
multiTuple = [[1, "one"], [2, "two"], [3, "three"]];
var Direction;
(function (Direction) {
    Direction[Direction["UP"] = 0] = "UP";
    Direction[Direction["DOWN"] = 1] = "DOWN";
    Direction[Direction["LEFT"] = 2] = "LEFT";
    Direction[Direction["RIGHT"] = 3] = "RIGHT";
})(Direction || (Direction = {}));
let move = Direction.UP;
var StatusCode;
(function (StatusCode) {
    StatusCode[StatusCode["Success"] = 200] = "Success";
    StatusCode[StatusCode["NotFound"] = 404] = "NotFound";
    StatusCode[StatusCode["ServerError"] = 500] = "ServerError";
})(StatusCode || (StatusCode = {}));
var FillInTheBlank;
(function (FillInTheBlank) {
    FillInTheBlank[FillInTheBlank["FIRST"] = 10] = "FIRST";
    FillInTheBlank[FillInTheBlank["SECOND"] = 11] = "SECOND";
    FillInTheBlank[FillInTheBlank["THIRD"] = 12] = "THIRD";
})(FillInTheBlank || (FillInTheBlank = {}));
var LogLevel;
(function (LogLevel) {
    LogLevel["Info"] = "INFO";
    LogLevel["Warning"] = "WARNING";
    LogLevel["Error"] = "ERROR";
})(LogLevel || (LogLevel = {}));
let currentLevel = LogLevel.Warning;
function checkStatus(value) {
    return StatusCode.Success;
}
class CustomApiResponse {
    status;
    constructor(status) {
        this.status = status;
    }
}
//# sourceMappingURL=datatypes.js.map