import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, switchMap, catchError, throwError } from 'rxjs';

interface LoginResponse {
  accessToken: string;
}

interface UserProfile {
  username: string;
  firstName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  http = inject(HttpClient);

  token = signal(localStorage.getItem('accessToken') ?? '');

  role = signal(localStorage.getItem('role') ?? '');

  isLoggedIn = computed(() => this.token() !== '');

  login(username: string, password: string) {

    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(

      tap(response => {

        localStorage.setItem('accessToken', response.accessToken);

        this.token.set(response.accessToken);

      }),

      switchMap(() =>

        this.http.get<UserProfile>(
          'https://dummyjson.com/auth/me'
        )

      ),

      tap(user => {

        this.role.set(user.role);

        localStorage.setItem('role', user.role);

      }),

      // the below catchError part is redundant because we already have the error interceptor handling this error globally, but just to demonstrate handling i have written here also.
      catchError(error => {

        this.logout();

        return throwError(() => error);

      })

    );

  }

  logout() {

    localStorage.removeItem('accessToken');
    localStorage.removeItem('role');

    this.token.set('');
    this.role.set('');

  }

}

/*
This login() method performs three main tasks:
1. Authenticates the user using their username and password.
2. Fetches the logged-in user's profile using the access token.
3. Stores the user's role and access token for authentication and authorization.
Let's understand the execution step by step.
1. Send login request
return this.http.post<LoginResponse>(
  'https://dummyjson.com/auth/login',
  { username, password }
)


- Sends a POST request to the login API.
- Sends the username and password in the request body.
- LoginResponse defines the expected structure of the response.
If the credentials are correct, the API returns an access token and user information.
2. First tap() – Store access token
tap(response => {

  localStorage.setItem('accessToken', response.accessToken);

  this.token.set(response.accessToken);

}),


This executes when the login API successfully returns a response.

Two things happen:
- Stores the access token in Local Storage so it persists after refreshing the page.
- Updates the token signal with the access token.
Why use tap()?

Because we want to perform side effects (storing data) without changing the response emitted by the Observable.
3. switchMap() – Fetch user profile
switchMap(() =>

  this.http.get<UserProfile>(
    'https://dummyjson.com/auth/me'
  )

),


This is the most important part.

After successfully storing the access token, we need to fetch the complete profile of the logged-in user.

switchMap():
- Receives the successful login response.
- Switches to another HTTP request.
- Subscribes to the /auth/me API request.
- Emits the response from the second API request.
But how does /auth/me know which user is logged in?

Your authentication interceptor should attach the access token to the second request.

For example:
const authReq = req.clone({
  setHeaders: {
    Authorization: `Bearer ${this.auth.token()}`
  }
});

return next(authReq);


This way, the API can identify the logged-in user using the token.
4. Second tap() – Store user role
tap(user => {

  this.role.set(user.role);

  localStorage.setItem('role', user.role);

}),


Once the /auth/me API successfully returns the user profile:
- this.role.set(user.role) updates the role signal.
- localStorage.setItem() stores the role in Local Storage.
For example, the API might return:
{
  id: 1,
  username: 'emilys',
  firstName: 'Emily',
  role: 'admin'
}


Now the role signal contains admin.

You can use this role to control access to different parts of your Angular application.
5. catchError() – Handle errors
catchError(error => {

  this.logout();

  return throwError(() => error);

})


If either of the two HTTP requests fails:
1. catchError() catches the error.
2. logout() clears the stored authentication information.
3. throwError() forwards the error to the component subscribing to this method.
For example, if login succeeds but fetching the profile fails, the user is logged out and the error is forwarded.
6. Complete execution flow
1. POST /auth/login

Send username and password

2. First tap()

Store access token in Local Storage and signal

3. switchMap()

Send GET /auth/me with the token

4. Second tap()

Store user role in Local Storage and signal

5. Observable emits final user profile

Component's next() executes


If either API request fails, execution goes to catchError() instead.
7. Why use switchMap() instead of two separate API calls?
Without switchMap(), you would have to manually subscribe to the login request and then subscribe again to the profile request inside it.

Using switchMap() allows you to chain both HTTP requests into a single Observable.

Remember these four operators:
Operator	Purpose
tap()	Perform side effects without changing emitted data
switchMap()	Switch to another Observable
catchError()	Handle errors
throwError()	Forward an error through an Observable
One important point: The component's next() callback executes only after both API requests succeed, because the final emitted value comes from /auth/me, not /auth/login.

*/