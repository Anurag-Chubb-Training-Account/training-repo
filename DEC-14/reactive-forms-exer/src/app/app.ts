import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomerAddressManagement } from './customer-address-management/customer-address-management';

@Component({
  imports: [RouterOutlet, CustomerAddressManagement],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive-forms-exer');
}
