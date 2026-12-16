how to pass req from one interceptor to another give eg code
To pass a request from one interceptor to another, we use next(req). Angular automatically forwards the request through the configured interceptor chain.

Let's take an example with two interceptors.

1. Logging Interceptor
logging.interceptor.ts

import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Logging Interceptor');

  console.log('Request URL:', req.url);

  return next(req);

};

Here:

req contains the original HTTP request.

next(req) passes the request to the next interceptor.

2. Header Interceptor
header.interceptor.ts

import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Header Interceptor');

  const modifiedRequest = req.clone({

    setHeaders: {
      'X-Application-Name': 'AngularDemo'
    }

  });

  return next(modifiedRequest);

};

Here:

The request received from the previous interceptor is available in req.

req.clone() creates a copy with an additional header.

next(modifiedRequest) passes the modified request forward.

3. Register both interceptors
In app.config.ts:

import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { loggingInterceptor } from './logging.interceptor';
import { headerInterceptor } from './header.interceptor';

export const appConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([
        loggingInterceptor,
        headerInterceptor
      ])
    )
  ]
};

Important: The order in withInterceptors() determines the order in which outgoing requests pass through the interceptors.

4. Execution flow
Suppose your component makes this request:

this.http.get('https://jsonplaceholder.typicode.com/users');

Component

HttpClient GET request

Logging Interceptor

Logs request URL

next(req)

Header Interceptor

Clones request and adds header

next(modifiedRequest)

Angular HTTP Backend

Sends modified request to server

5. What will be the console output?
Logging Interceptor
Request URL: https://jsonplaceholder.typicode.com/users

Header Interceptor
The server receives the request with this additional header:

X-Application-Name: AngularDemo
Remember these two things:

next(req) → Passes the original request to the next interceptor.

next(modifiedRequest) → Passes the modified request to the next interceptor.

Also, the response travels in the reverse direction through the interceptor chain.