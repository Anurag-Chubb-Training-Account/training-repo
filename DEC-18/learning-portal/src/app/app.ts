import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/internal/operators/filter';
import { Auth } from './auth';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  router = inject(Router);
  currentRoute = signal(this.router.url);

  auth = inject(Auth);
  isLoggedIn = this.auth.isLoggedIn;
  logout = this.auth.logout;

  constructor() {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: NavigationEnd) => {
        this.currentRoute.set(event.urlAfterRedirects);
      });
  }
}


// Line-by-line explanation of constructor part
// 1. this.router.events
// - Router provides an events Observable.
// - It emits events whenever Angular Router performs navigation.
// - Examples include navigation starting, ending, or failing.

// 2. .pipe()
// - Used to apply RxJS operators to an Observable.
// - Here, we use it to filter the router events.

// 3. filter(event => event instanceof NavigationEnd)
// - filter() allows only events that satisfy the given condition.
// - NavigationEnd means navigation has successfully completed.
// - Other events, such as NavigationStart, are ignored.

// 4. .subscribe()
// - Subscribes to the filtered Observable.
// - The callback executes whenever a NavigationEnd event occurs.

// 5. (event: NavigationEnd)
// - Specifies that the event is of type NavigationEnd.
// - This allows us to access its urlAfterRedirects property.

// 6. this.currentRoute.set(event.urlAfterRedirects)
// - urlAfterRedirects gives the final URL after any redirects.
// - .set() updates the signal with that URL.
// - Angular automatically updates the HTML wherever the signal is used.