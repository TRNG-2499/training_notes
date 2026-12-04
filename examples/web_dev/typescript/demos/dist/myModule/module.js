"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.myData = void 0;
exports.sayHello = sayHello;
exports.myData = "This is my exported data";
function sayHello() {
    console.log("Hello, World!");
}
class Employee {
    employeeId;
    empName;
    constructor(employeeId, empName) {
        this.employeeId = employeeId;
        this.empName = empName;
    }
    getDetails() {
        return `Employee ID: ${this.employeeId}, Employee Name: ${this.empName}`;
    }
}
exports.default = Employee;
//# sourceMappingURL=module.js.map