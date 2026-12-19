import { ResolveFn } from '@angular/router';
import { of, delay } from 'rxjs';

export const reportsResolver: ResolveFn<any> = (route, state) => {

  console.log('Resolver started');

  return of({

    totalEmployees: 150,
    totalDepartments: 5,
    activeEmployees: 140,
    inactiveEmployees: 10

  }).pipe(delay(3000));

};


// This code implements a Route Resolver in Angular. It provides employee report data before the Reports component is displayed.

// Let's understand it line by line.
// 1. Import Statements
// import { ResolveFn } from '@angular/router';
// import { of, delay } from 'rxjs';


// - ResolveFn: Type used to define a functional route resolver.
// - of: Converts the given data into an Observable.
// - delay: Delays the emission of data by a specified amount of time.
// 2. Define the Resolver
// export const reportsResolver: ResolveFn<any> = (route, state) => {


// - Defines a resolver named reportsResolver.
// - ResolveFn<any> specifies that this is a functional resolver that can return data of any type.
// - route: Contains information about the route being accessed.
// - state: Contains information about the router state and requested URL.
// 3. Console Statement
// console.log('Resolver started');


// Prints a message in the browser console when the resolver starts executing.
// 4. Return Employee Report Data
// return of({

//   totalEmployees: 150,
//   totalDepartments: 5,
//   activeEmployees: 140,
//   inactiveEmployees: 10

// }).pipe(delay(3000));


// Explanation:
// - of() converts the given JavaScript object into an Observable.
// - The object contains four employee report details.
// - .pipe() allows us to apply RxJS operators to the Observable.
// - delay(3000) delays the emission of the data by 3 seconds (3000 milliseconds).
// Important: The resolver returns an Observable that emits the report data after 3 seconds.
// 5. How Does It Execute?
// User navigates to /reports

// Resolver starts executing

// Console: Resolver started

// of() creates an Observable containing report data

// delay(3000)

// Waits for 3 seconds before emitting data.

// Resolver emits the report data

// Navigation continues and Reports component is activated.


// 6. Important Points
// 1. The resolver executes before the route's component is activated.
// 2. Angular waits for the Observable to emit its data.
// 3. delay(3000) is used here only to simulate a 3-second delay.
// 4. Once the data is emitted, Angular makes it available to the component through route data.
// In short: This resolver creates an Observable containing employee report details and delays its emission by 3 seconds. Angular waits for the data before activating the Reports component.