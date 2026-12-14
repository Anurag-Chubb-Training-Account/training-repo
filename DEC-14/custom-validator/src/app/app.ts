import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AccountRegistration } from './account-registration/account-registration';

@Component({
  imports: [RouterOutlet, AccountRegistration],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('custom-validator');
}
