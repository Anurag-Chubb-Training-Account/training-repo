import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

/**
 * Holds the static, predefined product catalogue.
 * Every component that needs product data imports it from here.
 */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products: Product[] = [
    { id: 1, name: 'Aurora Wireless Headphones', category: 'Electronics', price: 2499, mrp: 3999, rating: 4.4, reviews: 1820, icon: '🎧', tint: '#d9ecff', description: 'Over-ear Bluetooth headphones with 40-hour battery life and soft memory-foam cushions.' },
    { id: 2, name: 'Pixel Pro Smartphone 128GB', category: 'Electronics', price: 18999, mrp: 22999, rating: 4.3, reviews: 5432, icon: '📱', tint: '#e0e7ff', description: '6.5-inch AMOLED display, 50MP camera and a two-day battery.' },
    { id: 3, name: 'Zenbook Slim Laptop 14"', category: 'Electronics', price: 52990, mrp: 64990, rating: 4.5, reviews: 912, icon: '💻', tint: '#dff5ee', description: 'Lightweight 14-inch laptop with 16GB RAM and a 512GB SSD.' },
    { id: 4, name: 'Pulse Smart Watch', category: 'Electronics', price: 3299, mrp: 5499, rating: 4.1, reviews: 2210, icon: '⌚', tint: '#ffe4d6', description: 'Tracks heart rate, sleep and 20 sport modes. Water resistant to 50 metres.' },
    { id: 5, name: 'Trail Runner Sneakers', category: 'Fashion', price: 1799, mrp: 2999, rating: 4.2, reviews: 3105, icon: '👟', tint: '#ffe9ba', description: 'Cushioned everyday running shoes with a breathable mesh upper.' },
    { id: 6, name: 'Classic Denim Jacket', category: 'Fashion', price: 1499, mrp: 2499, rating: 4.0, reviews: 740, icon: '🧥', tint: '#d6e4f7', description: 'Mid-weight cotton denim jacket with a relaxed fit.' },
    { id: 7, name: 'Everyday Canvas Backpack', category: 'Fashion', price: 999, mrp: 1599, rating: 4.4, reviews: 4120, icon: '🎒', tint: '#e5f3d3', description: '25-litre backpack with a padded laptop sleeve and water-resistant lining.' },
    { id: 8, name: 'Sunbeam Polarised Sunglasses', category: 'Fashion', price: 649, mrp: 1299, rating: 3.9, reviews: 530, icon: '🕶️', tint: '#fbe0f0', description: 'UV400 polarised lenses in a lightweight frame.' },
    { id: 9, name: 'Ember Stainless Steel Kettle', category: 'Home & Kitchen', price: 1199, mrp: 1899, rating: 4.3, reviews: 2760, icon: '🫖', tint: '#ffe0dc', description: '1.8-litre electric kettle with auto shut-off and boil-dry protection.' },
    { id: 10, name: 'Nimbus Memory Foam Pillow', category: 'Home & Kitchen', price: 799, mrp: 1399, rating: 4.2, reviews: 1980, icon: '🛏️', tint: '#e8e3fb', description: 'Contour pillow that keeps its shape and supports your neck all night.' },
    { id: 11, name: 'Brewmaster Coffee Maker', category: 'Home & Kitchen', price: 3499, mrp: 4999, rating: 4.4, reviews: 860, icon: '☕', tint: '#f3e3d3', description: 'Programmable drip coffee maker with a reusable filter and 12-cup carafe.' },
    { id: 12, name: 'Leaf Indoor Plant Set', category: 'Home & Kitchen', price: 549, mrp: 899, rating: 4.6, reviews: 1320, icon: '🪴', tint: '#d9f2dc', description: 'Set of three easy-care indoor plants in ceramic pots.' },
    { id: 13, name: 'The Quiet Orchard (Novel)', category: 'Books', price: 349, mrp: 499, rating: 4.5, reviews: 6120, icon: '📖', tint: '#fff1c9', description: 'A bestselling family drama set across three generations of orchard keepers.' },
    { id: 14, name: 'Start Small: Habits That Stick', category: 'Books', price: 299, mrp: 450, rating: 4.3, reviews: 3890, icon: '📚', tint: '#ffe6cf', description: 'A practical guide to building routines you can keep.' },
    { id: 15, name: 'Hexa Yoga Mat 6mm', category: 'Sports', price: 699, mrp: 1199, rating: 4.2, reviews: 2470, icon: '🧘', tint: '#d8f0f0', description: 'Non-slip, extra-thick yoga mat with a carry strap.' },
    { id: 16, name: 'Volt Cricket Bat (Kashmir Willow)', category: 'Sports', price: 1599, mrp: 2299, rating: 4.1, reviews: 610, icon: '🏏', tint: '#f6e4c4', description: 'Full-size bat with a comfortable rubber grip and a thick edge.' }
  ];

  getAll(): Product[] {
    return [...this.products];
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }

  getByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }

  /** Returns products whose name, category or description contains the term (case-insensitive). */
  search(term: string): Product[] {
    const q = term.trim().toLowerCase();
    if (!q) { return this.getAll(); }
    return this.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }
}
