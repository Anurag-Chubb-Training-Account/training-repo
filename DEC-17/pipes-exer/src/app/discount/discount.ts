import { Component } from '@angular/core';
import { DiscountPipe } from '../discount-pipe';
import { CurrencyPipe, PercentPipe } from '@angular/common';

@Component({
  imports: [DiscountPipe, PercentPipe, CurrencyPipe],
  selector: 'app-discount',
  styleUrl: './discount.css',
  templateUrl: './discount.html',
})
export class Discount {
  arr = [
    { price: 1000},
    { price: 5000, discount: 20 },
    { price: 2000, discount: 15 },
    { price: 8000, discount: 25 }
  ];
}
