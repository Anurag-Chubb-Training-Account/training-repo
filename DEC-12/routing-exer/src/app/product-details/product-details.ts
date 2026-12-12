import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { products } from '../products-data';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  productId = this.activatedRoute.snapshot.paramMap.get('id');

  product = products.find(p => String(p.id) === this.productId);

  goBack() {
    this.router.navigate(['/products']);
  }
}
