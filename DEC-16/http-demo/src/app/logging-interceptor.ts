import {
  HttpInterceptorFn,
  HttpResponse
} from '@angular/common/http';

import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Request URL:', req.url);

  console.log('Request Method:', req.method);

  return next(req).pipe(

    tap(event => {

      if (event instanceof HttpResponse) {

        console.log('Response Status:', event.status);

        console.log('Response Body:', event.body); // how to log to cloud?

      }

    })

  );

};

// define interceptor
// HTTP Interceptor is an Angular feature that intercepts outgoing HTTP requests and incoming HTTP responses, allowing us to perform common operations such as logging, error handling, and adding authentication tokens without modifying individual service methods.

// What is the meaning of "without modifying individual service method"?
// It means you don't have to write the same code (like logging, adding authentication tokens, or handling common errors) inside every API method in your service.

// Example:

// Without an interceptor, you might write logging code inside each method:

// getUsers() {
//   console.log('Sending request...');
//   return this.http.get('/users');
// }

// getPosts() {
//   console.log('Sending request...');
//   return this.http.get('/posts');
// }

// With an interceptor, you write the logging logic once in the interceptor. It automatically applies to requests passing through it.

// So, "without modifying individual service methods" means handling common HTTP tasks centrally instead of repeating the same code in every API method.


// This code defines an HTTP Logging Interceptor in Angular. Its purpose is to monitor outgoing HTTP requests and incoming HTTP responses and display their details in the browser console.

// Let's understand it line by line.
// 1. Import statements
// import {
//   HttpInterceptorFn,
//   HttpResponse
// } from '@angular/common/http';

// import { tap } from 'rxjs';


// HttpInterceptorFn
// - It is a type used to create a functional HTTP interceptor in Angular.
// - It defines the structure of the interceptor function.
// - It allows us to intercept HTTP requests before they reach the server and observe responses when they return.
// HttpResponse
// - Represents an HTTP response received from the server.
// - We use it to identify when an actual HTTP response is received.
// - It provides information such as status code and response body.
// tap
// - An RxJS operator used to perform additional actions without modifying the data flowing through an Observable.
// - Here, we use it to log response information in the console.
// 2. Define the interceptor
// export const loggingInterceptor: HttpInterceptorFn = (req, next) => {


// - export: Makes the interceptor available to other files.
// - loggingInterceptor: Name of our interceptor.
// - HttpInterceptorFn: Specifies that this is a functional HTTP interceptor.
// - req: Represents the outgoing HTTP request.
// - next: Represents the next handler in the interceptor chain.
// What happens here?

// Whenever an HTTP request is made through Angular's HttpClient, this interceptor receives the request.

// For example:
// this.http.get('https://jsonplaceholder.typicode.com/users');


// The request first passes through this interceptor.
// 3. Log the request URL
// console.log('Request URL:', req.url);


// - req.url retrieves the URL to which the HTTP request is being sent.
// - console.log() displays it in the browser console.
// Example output:
// Request URL: https://jsonplaceholder.typicode.com/users


// This helps us identify which API endpoint is being accessed.
// 4. Log the request method
// console.log('Request Method:', req.method);


// - req.method retrieves the HTTP method used in the request.
// - It can be GET, POST, PUT, PATCH or DELETE.
// Example output:
// Request Method: GET


// This helps us identify what type of operation the application is performing.
// 5. Pass the request forward
// return next(req).pipe(


// This is one of the most important lines.

// next(req)
// - Passes the intercepted request to the next handler.
// - If there are no more interceptors, the request proceeds to the HTTP backend and eventually reaches the server.
// .pipe()

// - Allows us to apply RxJS operators to the Observable returned by next(req).

// Why do we use return?

// Because the interceptor must return an Observable representing the HTTP event stream so Angular can continue processing the request and response.
// 6. Use the tap operator
// tap(event => {


// - tap() allows us to perform additional actions when events are emitted by the HTTP Observable.
// - event represents an HTTP event received from the request-response process.
// These events can include:
// - Request sent events.
// - Upload or download progress events.
// - HTTP response events.
// We use tap() because we want to monitor these events without changing the original response.
// 7. Check whether the event is an HTTP response
// if (event instanceof HttpResponse) {


// Why is this condition necessary?

// As mentioned earlier, event can represent different types of HTTP events.

// We only want to log information when the actual HTTP response arrives.
// - instanceof: Checks whether an object belongs to a particular class.
// - HttpResponse: The class representing the actual HTTP response.
// Therefore, this condition ensures that the code inside executes only when an actual HTTP response is received.
// 8. Log the response status
// console.log('Response Status:', event.status);


// - event.status retrieves the HTTP status code returned by the server.

// Examples:
// Status code	Meaning
// 200	OK
// 201	Created
// 400	Bad Request
// 401	Unauthorized
// 404	Not Found
// 500	Internal Server Error

// Example output:
// Response Status: 200


// 9. Log the response body
// console.log('Response Body:', event.body);


// - event.body contains the actual data returned by the server.
// - It could contain an object, an array, a string or other response data.
// For example, if the API returns:
// {
//   "id": 1,
//   "name": "John",
//   "email": "john@example.com"
// }


// The console displays that response data.
// 10. Closing statements
//       }

//     })

//   );

// };


// These close:
// - if condition.
// - tap() operator.
// - .pipe() method.
// - Interceptor function.

// 11. How does the complete execution work?
// Angular component

// Calls HttpClient API

// Logging Interceptor

// Logs request URL and method

// Server

// Processes the HTTP request

// HTTP Response

// Returns status code and response body

// Logging Interceptor

// tap() logs response status and body

// Angular component

// Receives the response


// 12. How to log to the cloud instead of the browser console?
// Currently, your code uses:
// console.log('Response Body:', event.body);


// This displays information locally in the browser. It does not automatically send logs to the cloud.

// To store logs in a cloud logging platform, you need:
// 1. A backend logging API.
// 2. An Angular service or HTTP request to send the log information to that API.
// 3. A cloud logging platform connected to your backend, such as Azure Application Insights or AWS CloudWatch.
// Typical architecture:
// Angular Interceptor
//        |
//        v
// Backend Logging API
//        |
//        v
// Cloud Logging Platform
//        |
//        v
// View and Monitor Logs


// One important point: avoid logging sensitive information such as passwords, authentication tokens or personal data.

// Key concepts you learned
// Concept	Purpose
// HTTP Interceptor	Intercepts HTTP requests and responses
// HttpInterceptorFn	Defines a functional interceptor
// HttpResponse	Represents the HTTP response
// req.url	Retrieves request URL
// req.method	Retrieves HTTP method
// next(req)	Passes request forward
// pipe()	Applies RxJS operators
// tap()	Performs additional actions without modifying the Observable data
// event.status	Retrieves response status
// event.body	Retrieves response data

// Most important takeaway: An HTTP interceptor allows us to perform common tasks such as logging, authentication and error handling centrally, without modifying individual service methods.