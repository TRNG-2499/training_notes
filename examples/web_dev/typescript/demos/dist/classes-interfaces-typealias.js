"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let employeeKey = "name";
let payrollKey = "salary";
class Dog {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class FullTimeEmployee {
    id;
    name;
    department;
    payroll;
    constructor(id, name, department, payroll) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.payroll = payroll;
    }
    giveRaise(amount) {
        this.payroll.salary += amount;
    }
}
let instanceKey = "payroll";
const carol = new FullTimeEmployee(1, "Carol White", "Executive", { salary: 95000, bonusEligible: true });
console.log(carol.name);
console.log(carol.payroll.salary);
carol.giveRaise(5000);
console.log(carol.payroll.salary);
//# sourceMappingURL=classes-interfaces-typealias.js.map