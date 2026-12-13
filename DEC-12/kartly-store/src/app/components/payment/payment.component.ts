import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent {
  cart = inject(CartService);

  model = { fullName: '', address: '', pincode: '', cardNumber: '', expiry: '', cvv: '' };
  processing = false;
  orderId = '';
  paidAmount = 0;

  pay(form: NgForm): void {
    if (form.invalid || this.cart.items().length === 0) { return; }
    this.processing = true;
    // Mock payment: no real gateway, just a short delay.
    setTimeout(() => {
      this.paidAmount = this.cart.total();
      this.orderId = 'KTL' + Math.floor(100000 + Math.random() * 900000);
      this.cart.clear();
      this.processing = false;
    }, 1200);
  }
}
