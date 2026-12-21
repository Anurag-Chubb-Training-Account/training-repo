import { TestBed } from '@angular/core/testing';
import { Payroll } from './payroll';
import { Salary } from '../salary';
import { describe, it, expect, vi } from 'vitest';

describe('Payroll Component', () => {

  it('should calculate annual salary using mock service', () => {

    const mockSalaryService = {

      calculateAnnualSalary: vi.fn().mockReturnValue(999999)

    };

    TestBed.configureTestingModule({

      imports: [Payroll],

      providers: [
        {
          provide: Salary,
          useValue: mockSalaryService
        }
      ]

    });

    const fixture = TestBed.createComponent(Payroll);

    const component = fixture.componentInstance;

    component.calculate();

    expect(component.annualSalary()).toBe(999999);

    expect(
      mockSalaryService.calculateAnnualSalary
    ).toHaveBeenCalledWith(50000);

  });

});

// Angular Unit Testing with Mock Services
// This code demonstrates mocking a service while testing an Angular component.

// We are testing the Payroll component without using the actual Salary service. Instead, we create a fake service that returns a predefined value.

// The main concept is called Mocking.


// 2. Explanation line by line
// A. Import statements
// import { TestBed } from '@angular/core/testing';


// - TestBed is an Angular testing utility.
// - It creates a testing environment for Angular components.
// - It allows us to configure dependencies and create component instances.
// import { Payroll } from './payroll';


// - Imports the Payroll component that we want to test.
// import { Salary } from '../salary';


// - Imports the actual Salary service.
// - We need this because we want to replace this service with a mock service during testing.
// import { describe, it, expect, vi } from 'vitest';


// These are functions provided by Vitest:
// Function	Purpose
// describe()	Groups related test cases.
// it()	Defines an individual test case.
// expect()	Checks whether the result matches the expected value.
// vi	Provides mocking and spying utilities.
// B. describe()
// describe('Payroll Component', () => {


// - Groups all test cases related to the Payroll component.
// - 'Payroll Component' is the name displayed in the test results.
// C. Define the test case
// it('should calculate annual salary using mock service', () => {


// - it() defines an individual test.
// - The test checks whether the Payroll component correctly calculates annual salary using a mock Salary service.
// D. Create a mock service
// const mockSalaryService = {

//   calculateAnnualSalary: vi.fn().mockReturnValue(999999)

// };


// This is the most important part of the code.

// We are creating a fake service object instead of using the actual Salary service.

// Let's break it down.

// 1. mockSalaryService
// const mockSalaryService = {};


// This is an ordinary JavaScript object that represents our fake Salary service.

// 2. vi.fn()
// calculateAnnualSalary: vi.fn()


// - vi.fn() creates a mock function.
// - It does not execute the actual calculateAnnualSalary() method.
// - It allows us to track whether the function was called and which arguments were passed.
// 3. .mockReturnValue(999999)
// vi.fn().mockReturnValue(999999)


// - Specifies what the mock function should return whenever it is called.
// - Regardless of the input, it returns 999999.
// For example:
// mockSalaryService.calculateAnnualSalary(50000);


// Returns:
// 999999


// Important: The actual Salary service calculation is not performed here. We are deliberately controlling the returned value.
// E. Configure the testing module
// TestBed.configureTestingModule({

//   imports: [Payroll],

//   providers: [
//     {
//       provide: Salary,
//       useValue: mockSalaryService
//     }
//   ]

// });


// Here, we configure the Angular testing environment.

// 1. imports
// imports: [Payroll]


// - Imports the Payroll component into the testing environment.
// - This assumes Payroll is a standalone component.
// 2. providers
// providers: [
//   {
//     provide: Salary,
//     useValue: mockSalaryService
//   }
// ]


// This is where we replace the actual service with our mock service.

// Let's understand the three properties:
// Property	Meaning
// provide: Salary	Identifies the dependency we want to replace.
// useValue: mockSalaryService	Specifies the mock object that should be used instead.
// Normally, Angular injects the actual Salary service into the Payroll component.

// But here, we tell Angular:

// Whenever the Payroll component requests the Salary service, provide mockSalaryService instead of the actual Salary service.

// This is called dependency replacement.
// F. Create the component
// const fixture = TestBed.createComponent(Payroll);


// - Creates an instance of the Payroll component inside the testing environment.
// - fixture is a testing wrapper around the component.
// - It provides access to the component instance and its rendered HTML.
// G. Get the component instance
// const component = fixture.componentInstance;


// - Retrieves the actual Payroll component instance from the fixture.
// - We store it in the component variable.
// - Now we can access the component's properties and methods.
// For example:
// component.calculate();


// H. Execute the calculate method
// component.calculate();


// Suppose your Payroll component contains:
// salaryService = inject(Salary);

// annualSalary = signal(0);

// calculate() {
//   const result = this.salaryService.calculateAnnualSalary(50000);

//   this.annualSalary.set(result);
// }


// When component.calculate() executes:
// 1. It calls calculateAnnualSalary(50000).
// 2. Angular has injected our mock service instead of the actual Salary service.
// 3. The mock function returns 999999.
// 4. The returned value is stored in the annualSalary signal.
// Therefore:
// component.annualSalary()


// Returns:
// 999999


// I. First expect() – Check the result
// expect(component.annualSalary()).toBe(999999);


// - component.annualSalary() retrieves the current signal value.
// - .toBe(999999) checks whether the value is equal to 999999.
// If they match, the test passes.
// J. Second expect() – Verify function call
// expect(
//   mockSalaryService.calculateAnnualSalary
// ).toHaveBeenCalledWith(50000);


// This is another important assertion.
// - toHaveBeenCalledWith() checks whether a mock function was called with specific arguments.
// - Here, we are checking whether calculateAnnualSalary() was called with 50000.
// This verifies that the Payroll component passed the correct salary to the service.

// Notice the difference between the two assertions:
// Assertion	What it verifies
// toBe(999999)	Whether the calculated signal contains the expected value.
// toHaveBeenCalledWith(50000)	Whether the mock service method received the correct argument.
// 3. Understanding the complete execution flow
// Payroll Component

// Calls calculate()
// Salary Service dependency
// Replaced with mock service

// calculateAnnualSalary(50000)
// Mock returns 999999

// annualSalary signal updated
// Both assertions pass

// 4. What is mocking?
// Mocking is the process of replacing a real dependency with a fake object or function that returns predefined values during testing.

// Why do we use it?

// Suppose the Payroll component depends on the Salary service.
// - Without mocking: The actual Salary service executes its calculation logic.
// - With mocking: A fake Salary service returns a value that we specify.
// This allows us to test the Payroll component independently without depending on the actual Salary service implementation.
// 5. Unit testing vs Integration testing
// Unit Testing	Integration Testing
// Tests an individual unit independently.	Tests whether multiple units work together correctly.
// Dependencies are commonly mocked.	Often uses actual dependencies.
// Focuses on one component, service or function.	Focuses on interaction between components, services and other dependencies.
// Usually faster.	Usually takes more time.
// Example using your Payroll application
// Unit testing:
// - Test the Payroll component.
// - Replace the Salary service with a mock service.
// - Check whether Payroll correctly handles the returned value.
// Integration testing:
// - Test the Payroll component together with the actual Salary service.
// - Call the calculate method.
// - Verify that the actual salary calculation is correctly reflected in the Payroll component.
// Remember these important points
// 1. vi.fn() creates a mock function.
// 2. .mockReturnValue() specifies the value returned by the mock.
// 3. provide identifies which dependency to replace.
// 4. useValue supplies the mock object.
// 5. toHaveBeenCalledWith() verifies the arguments passed to a mock function.
// 6. Mocking is commonly used in unit testing to isolate the unit being tested, although it can also be used in integration tests.

// In short: Unit testing checks individual units independently, while integration testing checks whether multiple units work correctly together. Mocking is commonly used in unit testing to isolate dependencies.