import { Component, Input, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  private cart = inject(CartService);
  added = signal(false);

  get discount(): number {
    return Math.round(((this.product.mrp - this.product.price) / this.product.mrp) * 100);
  }

  addToCart(): void {
    this.cart.add(this.product);
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1200);
  }
}
