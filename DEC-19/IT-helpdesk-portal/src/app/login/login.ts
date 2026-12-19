import { Component, inject, signal } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  auth = inject(Auth);
  errormsg = signal('');
  router = inject(Router);
  login(username: string, password: string) {
    this.errormsg.set('');

    this.auth.login(username, password).subscribe({

      next: () => {
        this.router.navigate(['/']);
      },

      error: (err) => {
        this.errormsg.set('Login failed: ' + err.message);
      }
      
    })
  }
}
