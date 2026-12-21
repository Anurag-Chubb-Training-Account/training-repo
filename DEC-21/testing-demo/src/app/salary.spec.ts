import { TestBed } from '@angular/core/testing';
import { Salary } from './salary';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Salary Service', () => {

  let service: Salary;

  beforeEach(() => { // Arrange
    service = TestBed.inject(Salary);
  });

  it('should calculate annual salary', () => {

    let result = service.calculateAnnualSalary(50000); // Act

    expect(result).toBe(600000); // Assert

  });

  it('should calculate 10 percent bonus', () => {

    let result = service.calculateBonus(50000);

    expect(result).toBe(5000);

  });

  it('should return zero for zero salary', () => {

    expect(service.calculateAnnualSalary(0)).toBe(0);

  });

});


/* 
### How Signals Behave in Angular Unit Tests

Suppose a service has a signal initialized with a value of `10000`.

```typescript
salary = signal(10000);

increaseSalary() {
  this.salary.update(value => value + 5000);
}
```

**First `it()` test:**
- Initially, the salary value is `10000`.
- After calling `service.increaseSalary()`, the value becomes `15000`.
- Calling `service.salary()` returns `15000`.

**Next `it()` test:**
- The salary value starts again at `10000`.
- This is because `beforeEach()` executes before every test and creates a fresh service instance.
- Changes made in the previous test do not carry over to the next test.

**Important points:**
1. Each `it()` block runs as a separate test.
2. `beforeEach()` executes before every `it()` block.
3. A fresh service instance is created for each test.
4. Signal updates in a test affect only that test's service instance.
5. These changes do not automatically update signals in the actual running application.

**In short:** The first test changes the salary from `10000` to `15000`, but the next test starts with `10000` again.
*/ 


//Line by line explanation

// A. Import statements
// import { TestBed } from '@angular/core/testing';


// - TestBed is an Angular testing utility.
// - It creates a testing environment for Angular services and components.
// - It allows us to configure dependencies and inject services during testing.
// import { Salary } from './salary';


// - Imports the Salary service that we want to test.
// - We are testing the methods defined inside this service.
// import { describe, it, expect, beforeEach } from 'vitest';


// These are functions provided by Vitest:
// Function	Purpose
// describe()	Groups related test cases together.
// it()	Defines an individual test case.
// expect()	Checks whether the actual result matches the expected result.
// beforeEach()	Executes setup code before every test case.
// B. describe()
// describe('Salary Service', () => {


// - describe() groups related test cases.
// - Here, we are grouping all tests related to the Salary service.
// - 'Salary Service' is the name displayed in the test results.
// Think of it as a container holding all the test cases for the Salary service.
// C. Declare the service variable
// let service: Salary;


// - Declares a variable named service.
// - Its type is Salary.
// - We will store the injected instance of the Salary service in this variable.
// - All the test cases inside this describe() block can access it.
// D. beforeEach()
// beforeEach(() => {
//   TestBed.configureTestingModule({});
//   service = TestBed.inject(Salary);
// });


// This is the setup section, also called the Arrange phase.

// Let's understand both statements.

// 1. Configure the testing module
// TestBed.configureTestingModule({});


// - Configures the Angular testing environment.
// - The empty {} means we are not providing any additional testing configuration here.
// - Angular can use the service's own providedIn: 'root' registration to provide it.
// 2. Inject the service
// service = TestBed.inject(Salary);


// - TestBed.inject() retrieves an instance of the Salary service from Angular's dependency injection system.
// - The returned instance is stored in the service variable.
// - We can now access the service methods using service.
// For example:
// service.calculateAnnualSalary(50000);


// Why use beforeEach()?

// Suppose we have three test cases:
// - Test 1: Calculate annual salary.
// - Test 2: Calculate bonus.
// - Test 3: Check zero salary.
// beforeEach() executes before each of these three tests.

// This ensures that the testing environment is configured and the service is injected before each test.
// E. First test case – Annual salary
// it('should calculate annual salary', () => {

//   let result = service.calculateAnnualSalary(50000);

//   expect(result).toBe(600000);

// });


// Here, we are checking whether the annual salary calculation is correct.

// 1. Define the test
// it('should calculate annual salary', () => {


// - it() defines an individual test case.
// - The string describes what we want to test.
// 2. Act – Execute the method
// let result = service.calculateAnnualSalary(50000);


// - Calls the calculateAnnualSalary() method from the Salary service.
// - Passes 50000 as the monthly salary.
// - Stores the returned result in the result variable.
// If the service method is:
// calculateAnnualSalary(monthlySalary: number) {
//   return monthlySalary * 12;
// }


// The calculation will be:
// \[
// 50000 \times 12 = 600000
// \]

// Therefore, result contains 600000.

// 3. Assert – Verify the result
// expect(result).toBe(600000);


// - expect(result) specifies the actual result.
// - .toBe(600000) specifies the expected result.
// - Vitest checks whether both values are equal.
// If they match, the test passes. Otherwise, the test fails.
// F. Second test case – Calculate bonus
// it('should calculate 10 percent bonus', () => {

//   let result = service.calculateBonus(50000);

//   expect(result).toBe(5000);

// });


// Here, we are checking whether the service correctly calculates a 10% bonus.

// Act:
// let result = service.calculateBonus(50000);


// - Calls the calculateBonus() method.
// - Passes 50000 as the salary.
// - Stores the returned result.
// If the service method is:
// calculateBonus(salary: number) {
//   return salary * 0.10;
// }


// The calculation is:
// \[
// 50000 \times 0.10 = 5000
// \]

// Assert:
// expect(result).toBe(5000);


// Checks whether the returned bonus is equal to 5000.

// If yes, the test passes.
// G. Third test case – Zero salary
// it('should return zero for zero salary', () => {

//   expect(service.calculateAnnualSalary(0)).toBe(0);

// });


// Here, we are checking whether the annual salary method correctly handles zero as input.
// - Calls calculateAnnualSalary(0).
// - The method should return 0.
// - expect() checks the returned value.
// - .toBe(0) verifies that the result is zero.
// We don't need a separate result variable because we can directly pass the method's returned value to expect().
// 3. Understanding Arrange, Act and Assert (AAA)
// This is a common pattern followed while writing unit tests.
// 1. Arrange

// Prepare the testing environment.
// TestBed.configureTestingModule({});
// service = TestBed.inject(Salary);



// 2. Act

// Execute the method that you want to test.
// let result = service.calculateAnnualSalary(50000);



// 3. Assert

// Verify whether the actual result matches the expected result.
// expect(result).toBe(600000);




// 4. How the tests execute
// Your test file has three it() blocks.
// Execution	Test case	Expected result
// 1	Annual salary for 50000	600000
// 2	10% bonus for 50000	5000
// 3	Annual salary for 0	0
// The execution flow is:
// Start testing
// beforeEach()

// Configure TestBed and inject Salary

// Test 1: Annual salary

// Pass / Fail
// beforeEach() runs again

// Configure TestBed and inject Salary

// Test 2: Bonus

// Pass / Fail
// beforeEach() runs again

// Configure TestBed and inject Salary

// Test 3: Zero salary

// Pass / Fail
// Testing completed


// 5. Final summary
// - describe() groups related test cases.
// - it() defines an individual test.
// - beforeEach() prepares the testing environment before every test.
// - TestBed.configureTestingModule() configures Angular's testing module.
// - TestBed.inject() retrieves the service instance.
// - expect() checks the actual output.
// - toBe() compares the actual output with the expected value.
// - AAA stands for Arrange, Act and Assert.
// In short: A .spec.ts file tests whether your service methods produce the expected outputs without needing to run the entire application.