import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  // employeeId = 101;
  // employeeName = 'Rahul Sharma';
  // designation = 'Software Architect';
  // experience = 18;
  // salary = 85000;
  // department = 'IT';

  // isDisabled = true;
  // website = "https://angular.dev";

  // salary = 85000;

  // increaseSalary(){
  //   this.salary += 5000;
  // }

  // decreaseSalary(){
  //   this.salary -= 5000;
  // }

  // resetSalary(){
  //   this.salary = 85000;
  // }

  // one way data binding - Interpolation
  // two way data binding --ngModel
  employeeId = 101;
  employeeName = 'Rahul Sharma';
  designation = 'Software Architect';
  experience = 18;
  salary = 85000;
  department = 'IT';

  // After getting the data from the front end we can update the employee details in the backend or perform any necessary actions
  updateEmployeeDetails(){
    // call an api logic to update employee details in the backend
    console.log("Employee details updated successfully");
  }
}
