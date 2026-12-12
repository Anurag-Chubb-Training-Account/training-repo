There are 2 types of forms:
1) Reactive Forms
2) Template Forms

This project is a template form

Both empForm and empName are template reference variables in Angular. They allow us to access form-related information in the HTML template.

Let's understand them separately.
1. #empForm="ngForm"
<form #empForm="ngForm" (ngSubmit)="registerEmployee()">
- #empForm creates a template reference variable named empForm.
- ngForm connects that variable to Angular's form object.
- It allows us to access the overall form's status and values.

For example:
{{ empForm.valid }}
{{ empForm.invalid }}
{{ empForm.value | json }}
Here:
- empForm.valid tells whether all form validations are satisfied.
- empForm.invalid tells whether any validation has failed.
- empForm.value gives all form field values.

2. #empName="ngModel"
<input type="text"
       name="name"
       [(ngModel)]="employee.name"
       required
       minlength="3"
       #empName="ngModel">
- #empName creates a template reference variable named empName.
- ngModel connects it to Angular's form control object for this particular input.
- It allows us to check the validation status of the Employee Name field.
For example:
{{ empName.valid }}
{{ empName.invalid }}
{{ empName.touched }}
{{ empName.errors | json }}

Difference between them
empForm	empName
Represents the entire form.	Represents one input field.
Uses ngForm.	Uses ngModel.
Tracks overall form validation.	Tracks individual field validation.
Accesses all form values.	Accesses the name field's status and errors.
How your @if works
@if (empName.invalid && empName.touched) {
    <p style="color: red;">
        Enter at least 3 characters.
    </p>
}
This means:
1. empName.invalid → The name field has failed validation.
2. empName.touched → The user has interacted with the field and moved away from it.
3. && → Both conditions must be true.
In simple words: empForm monitors the entire form, whereas empName monitors only the Employee Name input field.

employee = {
    name: '',
    email: '',
    department: '',
    salary: null as number | null what is the meaning of this line?
  };
salary: null as number | null
This is a TypeScript type assertion that tells TypeScript that the salary property can hold either a number or null.

Let's break it down:
1. salary: null
Initially, the salary is set to null, meaning no salary value has been assigned yet.
2. number | null
The | symbol means OR.

It tells TypeScript that salary can contain:
- A number, such as 50000.
- null, meaning no value is currently assigned.
3. as number | null
This tells TypeScript to treat the initial null value as having the type number | null, rather than inferring its type as only null.
Example
employee = {
    name: '',
    email: '',
    department: '',
    salary: null as number | null
};
Later, you can assign:
this.employee.salary = 50000; // Valid
this.employee.salary = null;  // Valid
this.employee.salary = "50000"; // Error
In simple words: We use null as number | null because initially the salary is empty, but later it can contain a numeric value.

why not salary: number | null
Because number | null is a type declaration, not a value assignment.

Compare the two:

1. This is valid:
salary: null as number | null
Here:
- salary is the property.
- null is its initial value.
- as number | null tells TypeScript its allowed type.
2. This is not valid inside an object:
salary: number | null
Why? Because an object property needs a value after :, not just a type.
So where can we write number | null directly?
When declaring a type:
let salary: number | null = null;
Here, : number | null declares the type, and = null assigns the initial value.

Remember:
- : → Used to declare a type in variable declarations.
- = → Used to assign a value.
- as → Used for type assertion.