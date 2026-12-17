give eg how ngdocheck is Used to implement custom change detection logic.

Let's take an example where we want to detect whether an employee's salary has changed inside an object.

Normally, Angular's ngOnChanges() does not detect changes made inside an object when the object reference remains the same. We can use ngDoCheck() to implement our own check.

1. Parent component (app.ts)
import { Component } from '@angular/core';
import { Employee } from './employee/employee';

@Component({
  selector: 'app-root',
  imports: [Employee],
  template: `
    <app-employee [employee]="employee"></app-employee>

    <button (click)="changeSalary()">Change Salary</button>
  `
})
export class App {

  employee = {
    name: 'Anurag',
    salary: 50000
  };

  changeSalary() {
    this.employee.salary = 60000;
  }
}

2. Child component (employee.ts)
import { Component, Input, DoCheck } from '@angular/core';

@Component({
  selector: 'app-employee',
  template: `
    <h3>{{ employee.name }}</h3>
    <p>Salary: {{ employee.salary }}</p>
  `
})
export class Employee implements DoCheck {

  @Input() employee: any;

  previousSalary = 0;

  ngDoCheck() {

    if (this.employee.salary !== this.previousSalary) {

      console.log('Salary has changed!');

      console.log('Previous Salary:', this.previousSalary);

      console.log('Current Salary:', this.employee.salary);

      this.previousSalary = this.employee.salary;
    }

  }
}

3. How does it work?
Initially:

Employee salary = 50000.

previousSalary = 0.

ngDoCheck() compares both values.

Since they are different, it detects the initial value and updates previousSalary to 50000.

When you click Change Salary:

The salary changes to 60000.

The employee object reference remains the same.

ngOnChanges() does not detect this internal mutation.

ngDoCheck() executes and compares the current salary with previousSalary.

Since 60000 is different from 50000, it detects the change and updates the previous value.

Console output

Salary has changed!
Previous Salary: 0
Current Salary: 50000

Salary has changed!
Previous Salary: 50000
Current Salary: 60000
Key takeaway
ngDoCheck() allows us to manually compare values and detect changes that ngOnChanges() might not detect, such as mutations inside an existing object.

Remember: ngDoCheck() itself does not automatically detect every internal change. We write the comparison logic ourselves.