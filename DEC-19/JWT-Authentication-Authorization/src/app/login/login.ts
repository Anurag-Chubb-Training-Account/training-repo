import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  auth = inject(Auth);
  router = inject(Router);

  errorMessage = signal('');

  login(username: string, password: string) {

    this.errorMessage.set('');

    this.auth.login(username, password).subscribe({

      next: response => {

        console.log('Login successful');

        this.router.navigate(['/payroll']);

      },

      error: err => {

        this.errorMessage.set('Login failed');

      }

    });

  }

}


// In your code, next executes when the login API request succeeds, and error executes when the login API request fails.

// Let's understand exactly when each one executes.
// 1. When does next execute?
// this.auth.login(username, password).subscribe({

//   next: response => {

//     console.log('Login successful');

//     this.router.navigate(['/payroll']);

//   },

//   error: err => {

//     this.errorMessage.set('Login failed');

//   }

// });


// Your Auth service makes an HTTP POST request:
// return this.http.post<LoginResponse>(
//   'https://dummyjson.com/auth/login',
//   { username, password }
// )


// If the API accepts the credentials and returns a successful HTTP response (2xx status):
// 1. The API sends the login response.
// 2. The next callback executes.
// 3. Login successful is printed.
// 4. The user is navigated to /payroll.
// Success scenario
// User enters correct credentials
//           |
//           v
// HTTP POST request sent
//           |
//           v
// API validates credentials
//           |
//           v
// HTTP 200 OK + response data
//           |
//           v
// next() executes
//           |
//           v
// tap() stores accessToken
//           |
//           v
// Navigate to /payroll


// 2. When does error execute?
// If the API returns an unsuccessful HTTP status (such as 400 or 401), the error callback executes.

// For example, if the user enters incorrect credentials:
// 1. The API rejects the login request.
// 2. The API returns an error response.
// 3. The error callback executes.
// 4. Login failed is stored in your signal.
// 5. The user stays on the login page.
// Failure scenario
// User enters incorrect credentials
//           |
//           v
// HTTP POST request sent
//           |
//           v
// API rejects credentials
//           |
//           v
// HTTP 400/401 error response
//           |
//           v
// error() executes
//           |
//           v
// errorMessage.set('Login failed')
//           |
//           v
// User stays on login page


// 3. What about your tap()?
// This is important:
// .pipe(
//   tap(response => {

//     localStorage.setItem('accessToken', response.accessToken);

//     this.token.set(response.accessToken);

//   })
// );


// tap() executes when the observable emits a successful response.

// Therefore:
// - If the API succeeds → tap() executes, followed by next.
// - If the API fails → tap() does not execute, and error executes.