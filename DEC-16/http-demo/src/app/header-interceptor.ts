import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  const modifiedRequest = req.clone({ // request object is immutable, so we need to clone it and modify the clone

    setHeaders: {

      'X-Application-Name': 'AngularDemo'

    }

  });

  return next(modifiedRequest);

};


// This code defines an HTTP Header Interceptor in Angular. Its purpose is to automatically add a custom HTTP header to every outgoing HTTP request.

// Let's understand it line by line.
// 1. Import statement
// import { HttpInterceptorFn } from '@angular/common/http';
// - HttpInterceptorFn is a type used to create a functional HTTP interceptor.
// - It defines the structure of our interceptor function.
// 2. Define the interceptor
// export const headerInterceptor: HttpInterceptorFn = (req, next) => {
// - export makes the interceptor available to other files.
// - headerInterceptor is the name of our interceptor.
// - HttpInterceptorFn specifies that this is a functional interceptor.
// - req represents the original outgoing HTTP request.
// - next represents the next handler in the interceptor chain.
// Whenever Angular makes an HTTP request using HttpClient, this interceptor gets an opportunity to modify it.
// 3. Clone the request
// const modifiedRequest = req.clone({
// This is one of the most important lines.

// Why do we use clone()?

// HTTP request objects in Angular are immutable.

// Immutable means we cannot directly modify the original request object after it has been created.

// For example, we cannot directly do:
// req.headers.set('X-Application-Name', 'AngularDemo');
// This does not update the original request because Angular's HttpHeaders are also immutable.

// Therefore, we use:
// req.clone()
// It creates a new request object based on the original request, allowing us to apply modifications.

// Here, modifiedRequest stores the newly created request.
// 4. Add a custom header
// setHeaders: {
//   'X-Application-Name': 'AngularDemo'
// }
// This adds a custom HTTP header to the cloned request.

// Let's understand both parts:
// - X-Application-Name: Name of the custom header.
// - AngularDemo: Value assigned to that header.
// What is an HTTP header?

// HTTP headers are additional information sent along with an HTTP request or response.

// For example, headers can contain:
// - Authentication tokens.
// - Content types.
// - Application information.
// - Language preferences.
// In our case, we are sending information that identifies the application.

// The outgoing request will contain something like:
// X-Application-Name: AngularDemo
// Note: This header is custom. The server must know how to use it if it needs to perform any specific operation based on its value.
// 5. Pass the modified request forward
// return next(modifiedRequest);
// This passes the modified request to the next handler in the interceptor chain.

// There are two possibilities:
// 1. If another interceptor exists, the modified request goes to that interceptor.
// 2. If no more interceptors exist, the request reaches Angular's HTTP backend, which sends it to the actual server.
// Notice that we are passing modifiedRequest instead of req.

// Why?

// Because we want the server to receive the request containing our newly added header.
// 6. Complete execution flow
// Angular Component

// Makes an HTTP request using HttpClient
// Header Interceptor

// Receives the original request
// req.clone()

// Creates a modified copy and adds the custom header
// X-Application-Name: AngularDemo
// next(modifiedRequest)

// Passes modified request forward
// Angular HTTP Backend

// Sends request to the server
// 7. Where is this interceptor useful?
// Suppose your application has 20 different API calls.

// Without an interceptor, you might have to add the same custom header individually to every request.

// With an interceptor, you add the header centrally, and it gets attached automatically to outgoing requests passing through that interceptor.

// This avoids repeating the same code in individual service methods.
// Important concepts to remember
// Concept	Meaning
// req	Original HTTP request
// req.clone()	Creates a modified copy of the request
// Immutable	Original request cannot be directly modified
// setHeaders	Adds or replaces specified HTTP headers
// modifiedRequest	Newly created request containing the custom header
// next(modifiedRequest)	Passes the modified request forward
// Main takeaway: We use an HTTP header interceptor to centrally add or modify HTTP headers for outgoing requests without having to write the same header logic in every service method.