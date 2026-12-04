"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let impossible;
function alwaysThrowsError(message) {
    throw new Error(message);
}
let coord = { x: 5, y: "10" };
let id;
id = 101;
id = "user-101";
function printId(id) {
    console.log(`ID: ${id}`);
}
printId(101);
printId("user-101");
let orderStatus = "pending";
let quantity = 3;
let notuseful = true;
let myTuple = ["joseph", 2];
let vehicle;
vehicle = { wheels: 4 };
vehicle = { propellers: 2 };
function describeVehicle(v) {
    if ("wheels" in v) {
        console.log(`Car with ${v.wheels} wheels`);
    }
    else {
        console.log(`Boat with ${v.propellers} propellers`);
    }
}
function giveMeNumOrString(check) {
    return check ? 100 : "One Hundred";
}
function checkStatus(code) {
    if (code === 200) {
        return "success";
    }
    else if (code === 202) {
        return "pending";
    }
    else {
        return "error";
    }
}
let status = checkStatus(200);
//# sourceMappingURL=advanced-types.js.map