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
  router = inject(Router);
  errormsg = signal('');

  login(username: string, password: string) {
    if(!this.auth.login(username, password)) {
      this.errormsg.set('Invalid username or password');
    } 
    else {
      this.router.navigate(['/dashboard']);
      this.errormsg.set('');
    }
  }

  
}
