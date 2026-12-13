import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  private productService = inject(ProductService);
  categories = this.productService.getCategories();
  deals = this.productService.getAll()
    .sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp)
    .slice(0, 4);
  topRated = this.productService.getAll().sort((a, b) => b.rating - a.rating).slice(0, 4);

  catIcon(category: string): string {
    return this.productService.getByCategory(category)[0]?.icon ?? '🛍️';
  }
}
