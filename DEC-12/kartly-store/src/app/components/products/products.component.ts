import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product } from '../../models/product.model';

type Sort = 'featured' | 'priceAsc' | 'priceDesc' | 'rating';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  categories = this.productService.getCategories();
  sort: Sort = 'featured';

  params = toSignal(
    this.route.queryParamMap.pipe(map(p => ({ q: p.get('q') ?? '', category: p.get('category') ?? '' }))),
    { initialValue: { q: '', category: '' } }
  );

  get results(): Product[] {
    const { q, category } = this.params();
    let list = this.productService.search(q);
    if (category) { list = list.filter(p => p.category === category); }
    switch (this.sort) {
      case 'priceAsc': return [...list].sort((a, b) => a.price - b.price);
      case 'priceDesc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating': return [...list].sort((a, b) => b.rating - a.rating);
      default: return list;
    }
  }

  onSort(value: string): void {
    this.sort = value as Sort;
  }
}
