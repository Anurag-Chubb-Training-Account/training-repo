import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  products = [
  { id: 101, product: 'Laptop', price: 55000, stock: 10, category: 'Electronics' },
  { id: 102, product: 'Smartphone', price: 25000, stock: 3, category: 'Electronics' },
  { id: 103, product: 'Keyboard', price: 1500, stock: 0, category: 'Accessories' },
  { id: 104, product: 'Monitor', price: 12000, stock: 15, category: 'Electronics' },
  { id: 105, product: 'Mouse', price: 800, stock: 2, category: 'Accessories' },
  { id: 106, product: 'Desk', price: 9000, stock: 4, category: 'Furniture' },
];

  showProducts = false;

  toggleProducts() {
    this.showProducts = !this.showProducts;
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
  
  clearProducts() {
    this.products = [];
  }
}
