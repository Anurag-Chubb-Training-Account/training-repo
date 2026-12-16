import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Entered Error Interceptor');

  return next(req).pipe(

    catchError(err => {

      console.log('Error Interceptor caught an error');

      console.log('HTTP Status:', err.status);

      console.log('Error Message:', err.message);

      return throwError(() => err);

    })

  );

}; // what is the use of using this interceptor and removing the error handling from individual components?
//1st advantage is it does global error handling because it is not just defined at component level
//2nd advantage is it reduces repetitive error handling code in individual components
//3rd advantage is it centralizes error logging and management, making it easier to maintain and update
//4th advantage is it allows for consistent error responses and user notifications across the application


// This code defines an HTTP Error Interceptor in Angular. Its purpose is to centrally catch HTTP errors, log error information and pass the error back to the component or service that made the request.

// Let's understand it line by line.
// 1. Import statements
// import { HttpInterceptorFn } from '@angular/common/http';
// import { catchError, throwError } from 'rxjs';
// HttpInterceptorFn
// - Used to define a functional HTTP interceptor.
// - Allows us to intercept outgoing requests and incoming responses.
// catchError
// - An RxJS operator used to catch errors occurring in an Observable.
// - Here, it catches HTTP errors returned by the server or errors occurring during the HTTP request.
// throwError
// - An RxJS function used to create an Observable that emits an error.
// - Here, we use it to pass the caught error back to the component or service.


// 2. Define the interceptor
// export const errorInterceptor: HttpInterceptorFn = (req, next) => {
// - errorInterceptor: Name of our interceptor.
// - HttpInterceptorFn: Specifies that this is a functional HTTP interceptor.
// - req: Represents the outgoing HTTP request.
// - next: Represents the next handler in the interceptor chain.
// Whenever an HTTP request is made using Angular's HttpClient, this interceptor gets executed.


// 3. Log when the interceptor is entered
// console.log('Entered Error Interceptor');
// This statement executes when the request enters the error interceptor.

// It helps us confirm that the interceptor is being executed.

// Example console output:
// Entered Error Interceptor
// Important: This does not mean an error has occurred. It simply means the request has entered the interceptor.


// 4. Pass the request forward
// return next(req).pipe(
// - next(req) passes the request to the next handler.
// - If no more interceptors exist, the request reaches Angular's HTTP backend.
// - .pipe() allows us to apply RxJS operators to the returned Observable.
// The request is sent normally. We are not modifying it here.


// 5. Catch the error using catchError
// catchError(err => {
// This is the most important part of this interceptor.
// - catchError monitors the Observable for errors.
// - If the HTTP request fails, this operator catches the error.
// - err represents the error object containing information about the failure.
// For example, an HTTP request might fail because:
// - The requested resource does not exist (404).
// - The server encounters an internal error (500).
// - The user is not authorized (401).
// - There is a network connectivity problem.
// Instead of allowing the error to pass without handling it here, we catch it and perform additional operations.


// 6. Log the error
// console.log('Error Interceptor caught an error');
// This statement executes when an error is caught by catchError.

// It confirms that the HTTP request has failed and the interceptor has caught the error.
// console.log('HTTP Status:', err.status);
// - err.status retrieves the HTTP status code associated with the error.

// Examples:
// Status	Meaning
// 400	Bad Request
// 401	Unauthorized
// 403	Forbidden
// 404	Not Found
// 500	Internal Server Error
// 0	Often a network or connection error
// console.log('Error Message:', err.message);
// - err.message retrieves the error message.
// - It provides information about what went wrong.
// For example:
// Error Interceptor caught an error
// HTTP Status: 404
// Error Message: Http failure response for ...: 404 Not Found


// 7. Pass the error back using throwError
// return throwError(() => err);
// This is another important line.

// Why do we need it?

// When catchError catches an error, it must return an Observable.

// We have two choices:
// 1. Return a replacement value or another Observable, allowing the error to be recovered.
// 2. Return an error Observable, allowing the error to continue to the subscriber.
// Here, we choose the second option.
// - throwError() creates an Observable that emits the original error.
// - () => err is a factory function that returns the caught error.
// - The error is passed back to the component or service that subscribed to the HTTP request.
// Why not simply log the error and stop?

// Because the component or service might also need to handle the error, for example, by displaying an error message to the user.


// 8. Complete execution flow
// Angular Component

// Makes an HTTP request
// Error Interceptor

// Logs "Entered Error Interceptor"
// Angular HTTP Backend

// Sends request to the server
// Server returns an error

// For example, 404 Not Found
// catchError()

// Catches and logs the error status and message
// throwError(() => err)

// Forwards the original error
// Component / Service

// Receives the error in its error callback


// 9. How does the component receive this error?
// Suppose your service has:
// getUsers() {
//   return this.http.get('https://example.com/users');
// }
// Your component subscribes:
// this.userService.getUsers().subscribe({

//   next: (data) => {
//     console.log('Users:', data);
//   },

//   error: (err) => {
//     console.log('Component received error:', err);
//   }

// });
// If the request fails:
// 1. The error interceptor catches the error.
// 2. It logs the HTTP status and error message.
// 3. throwError(() => err) forwards the original error.
// 4. The component's error callback receives it.
// Notice: The interceptor does not replace the component's error handling. It performs centralized error handling and then rethrows the error so the component can handle it too.


// 10. Important concepts to remember
// Concept	Purpose
// catchError()	Catches errors from an Observable
// err	Contains information about the error
// err.status	Retrieves HTTP error status
// err.message	Retrieves error message
// throwError()	Creates an Observable that emits an error
// return throwError(() => err)	Passes the original error back to the subscriber
// Main takeaway: An HTTP Error Interceptor allows us to catch and log HTTP errors centrally without writing the same error-logging logic in every service method. It can then rethrow the error so individual components can handle it according to their requirements.