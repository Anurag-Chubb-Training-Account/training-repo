import { Component, inject, signal } from '@angular/core';
import { Discount } from '../discount';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  price = signal<number>(2000);
  discount = inject(Discount);

  discountedPrice = signal<number>(2000);

  calculateFinalPrice(){
    const discountPercent = this.discount.getDiscountPercentage();

    this.discountedPrice.update(p => p - (p * discountPercent / 100));
  }
}
