var employees = [
    { id: 1, name: "John", age: 25, department: "IT", salary: 50000 },
    { id: 2, name: "Alice", age: 30, department: "HR", salary: 45000 },
    { id: 3, name: "Bob", age: 35, department: "Finance", salary: 60000 },
    { id: 4, name: "David", age: 28, department: "IT", salary: 55000 },
    { id: 5, name: "Emma", age: 40, department: "HR", salary: 70000 }
];

function a() {
    for (var i = 0; i < employees.length; i++) {
        console.log(employees[i]);
    }
}

function b(id) {
    for (var i = 0; i < employees.length; i++) {
        if (employees[i].id == id) {
            console.log(employees[i]);
            return;
        }
    }
    console.log("Not Found");
}

function c(dep) {
    var arr = [];
    for (var i = 0; i < employees.length; i++) {
        if (employees[i].department == dep) {
            arr.push(employees[i]);
        }
    }
    console.log(arr);
}

function d() {
    var total = 0;
    for (var i = 0; i < employees.length; i++) {
        total = total + employees[i].salary;
    }
    console.log(total);
}

function e() {
    var max = employees[0];

    for (var i = 1; i < employees.length; i++) {
        if (employees[i].salary > max.salary) {
            max = employees[i];
        }
    }

    console.log(max);
}

function f() {
    var min = employees[0];

    for (var i = 1; i < employees.length; i++) {
        if (employees[i].salary < min.salary) {
            min = employees[i];
        }
    }

    console.log(min);
}

function g(id, amount) {
    for (var i = 0; i < employees.length; i++) {
        if (employees[i].id == id) {
            employees[i].salary =
                employees[i].salary + amount;
        }
    }
}

function h() {
    var count = 0;

    for (var i = 0; i < employees.length; i++) {
        if (employees[i].department == "IT") {
            count++;
        }
    }

    console.log(count);
}

function i() {
    var count = 0;

    for (var j = 0; j < employees.length; j++) {
        if (employees[j].department == "HR") {
            count++;
        }
    }

    console.log(count);
}

function j() {
    var count = 0;

    for (var j = 0; j < employees.length; j++) {
        if (employees[j].department == "Finance") {
            count++;
        }
    }

    console.log(count);
}

function k() {
    for (var i = 0; i < employees.length; i++) {
        if (employees[i].age > 30) {
            console.log(employees[i]);
        }
    }
}

function l() {
    var arr = [];

    for (var i = 0; i < employees.length; i++) {
        arr.push(employees[i].name);
    }

    console.log(arr);
}

function m(id) {
    for (var i = 0; i < employees.length; i++) {
        if (employees[i].id == id) {
            employees.splice(i, 1);
            break;
        }
    }
}

function n(emp) {
    employees.push(emp);
}

function o() {
    employees.sort(function (a, b) {
        return a.salary - b.salary;
    });

    console.log(employees);
}

function p() {
    employees.sort(function (a, b) {
        return b.salary - a.salary;
    });

    console.log(employees);
}

function q() {
    var total = 0;

    for (var i = 0; i < employees.length; i++) {
        total += employees[i].salary;
    }

    console.log(total / employees.length);
}

function r() {
    var names = [];

    for (var i = 0; i < employees.length; i++) {
        names.push(employees[i].name.toUpperCase());
    }

    console.log(names);
}

function s() {
    var result = [];

    for (var i = 0; i < employees.length; i++) {
        if (employees[i].salary > 50000) {
            result.push(employees[i]);
        }
    }

    console.log(result);
}

function t() {
    var result = [];

    for (var i = 0; i < employees.length; i++) {
        if (employees[i].salary < 50000) {
            result.push(employees[i]);
        }
    }

    console.log(result);
}

a();
b(3);
c("IT");
d();
e();
f();
g(1, 5000);
h();
i();
j();
k();
l();
q();
r();
s();
t();