import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {

  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  return router.createUrlTree(['/login']);

};

// In Angular, route and state are parameters automatically passed by Angular when a route guard executes.
// export const authGuard: CanActivateFn = (route, state) => {


// 1. route (ActivatedRouteSnapshot)
// Contains information about the specific route being accessed.

// For example:
// - Route path
// - Route parameters
// - Query parameters
// - Route data
// Example:

// If the user accesses /employees/101, you can get the employee ID using:
// route.paramMap.get('id');


// 2. state (RouterStateSnapshot)
// Contains information about the current router state, including the URL the user is trying to access.

// Example:
// console.log(state.url);


// If the user tries to access /employees/101, the output will be:
// /employees/101


// Difference
// route	state
// Contains information about the specific route.	Contains information about the overall router state.
// Used to access route parameters and query parameters.	Used to access the URL being requested.
// Example: route.paramMap.get('id')	Example: state.url
// In short:
// - route → Information about the route being accessed.
// - state → Information about the router state and requested URL.
// Note: Both are automatically provided by Angular. You don't need to pass them manually.



// http://localhost:4200/employees/101?role=admin

// Your guard:
// export const authGuard: CanActivateFn = (route, state) => {

//   console.log(route.url);
//   console.log(route.params);
//   console.log(route.queryParams);

//   console.log(state.url);

//   return true;
// };


// Output
// Expression	Output
// route.url	['employees', '101']
// route.params	{ id: '101' }
// route.queryParams	{ role: 'admin' }
// state.url	/employees/101?role=admin




// - navigate() → Tells Angular to navigate to a URL immediately.
// - createUrlTree() → Creates an object representing a URL and gives it to Angular. Angular decides what to do with it.
// 1. Using navigate()
// router.navigate(['/login']);


// Here:
// - Angular immediately starts navigation to /login.
// - It is an instruction to perform navigation.
// - It returns a Promise.
// 2. Using createUrlTree()
// return router.createUrlTree(['/login']);


// Here:
// - Angular creates a UrlTree representing /login.
// - It does not navigate immediately.
// - It returns the UrlTree to the caller.
// - When returned from a guard, Angular automatically redirects to /login.
// 3. Why do we use createUrlTree() in Guards?

// The execution is:
// User tries to access /employees

// Auth Guard executes

// Checks isLoggedIn

// isLoggedIn = false

// Returns UrlTree for /login

// Angular redirects user to /login


// 4. Can we use navigate() in the guard?
// Yes, technically:
// router.navigate(['/login']);
// return false;


// But this is not recommended because:
// - navigate() starts a separate navigation.
// - return false cancels the original navigation.
// - It is better to let the guard return the redirect destination directly.
// Remember this for interviews
// navigate()	createUrlTree()
// Performs navigation.	Creates a URL representation.
// Used in components and services.	Commonly used in route guards.
// Returns a Promise.	Returns a UrlTree.
// Navigation starts immediately.	Navigation happens when Angular processes the returned UrlTree.
// Easiest way to remember: navigate() means go there, whereas createUrlTree() means here is where you should go.