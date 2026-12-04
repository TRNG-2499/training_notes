"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BankAccount {
    accountHolder;
    balance;
    accountNumber;
    constructor(accountHolder, balance, accountNumber) {
        this.accountHolder = accountHolder;
        this.balance = balance;
        this.accountNumber = accountNumber;
    }
    getBalance() {
        return this.balance;
    }
    applyInterest(rate) {
        this.balance += this.balance * rate;
    }
    runMonthlyInterest() {
        this.applyInterest(0.01);
    }
}
const account = new BankAccount("Ana Smith", 1000, "ACC-001");
console.log(account.accountHolder);
console.log(account.getBalance());
class SavingsAccount extends BankAccount {
    showAccountNumber() {
        console.log(`Account Number: ${this.accountNumber}`);
    }
}
const savings = new SavingsAccount("Carol White", 5000, "ACC-002");
savings.showAccountNumber();
class Employee {
    name;
    id;
    constructor(name, id) {
        this.name = name;
        this.id = id;
    }
    getId() {
        return this.id;
    }
}
const employee = new Employee("Bob Smith", 42);
console.log(employee.name);
//# sourceMappingURL=access-modifiers.js.map