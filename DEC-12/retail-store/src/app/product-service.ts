import { Service } from '@angular/core';

@Service()
export class ProductService {
    products = [
        { id: 1, name: 'Samsung Galaxy M35 5G', price: 17000, description: '5G smartphone with 6000mAh battery and AMOLED display' },
        { id: 2, name: 'Apple iPhone 15', price: 55000, description: 'Apple smartphone with A16 Bionic chip and 48MP camera' },
        { id: 3, name: 'OnePlus Nord CE 4', price: 25000, description: '5G smartphone with Snapdragon processor and fast charging' },
        { id: 4, name: 'boAt Airdopes 141', price: 1200, description: 'Wireless earbuds with Bluetooth connectivity and long battery life' },
        { id: 5, name: 'Sony WH-CH520', price: 4500, description: 'Wireless headphones with up to 50 hours of battery life' },
        { id: 6, name: 'Dell Inspiron 15', price: 55000, description: 'Laptop with Intel Core i5 processor and 15.6-inch display' },
        { id: 7, name: 'HP Pavilion 14', price: 62000, description: 'Lightweight laptop suitable for work, study and entertainment' },
        { id: 8, name: 'Logitech M221 Mouse', price: 800, description: 'Wireless silent mouse with comfortable ergonomic design' },
        { id: 9, name: 'Logitech K380 Keyboard', price: 2800, description: 'Compact Bluetooth keyboard compatible with multiple devices' },
        { id: 10, name: 'Samsung 24-inch Monitor', price: 9500, description: 'Full HD monitor with slim design and eye comfort technology' },
        { id: 11, name: 'Apple iPad 10th Generation', price: 32000, description: 'Tablet with 10.9-inch Liquid Retina display and A14 chip' },
        { id: 12, name: 'Canon EOS 1500D', price: 38000, description: 'DSLR camera with 24.1MP sensor and Wi-Fi connectivity' },
        { id: 13, name: 'Mi Power Bank 20000mAh', price: 2200, description: 'High-capacity power bank with fast charging support' },
        { id: 14, name: 'boAt Stone 350', price: 1500, description: 'Portable Bluetooth speaker with powerful sound and water resistance' },
        { id: 15, name: 'Noise ColorFit Pro 5', price: 3500, description: 'Smartwatch with AMOLED display and health tracking features' },
        { id: 16, name: 'Philips Air Fryer', price: 8500, description: 'Air fryer for preparing food with little or no added oil' },
        { id: 17, name: 'Prestige Electric Kettle', price: 1200, description: '1.5-litre electric kettle with stainless steel body' },
        { id: 18, name: 'Wildcraft Backpack', price: 1800, description: 'Durable 30-litre backpack suitable for travel and everyday use' },
        { id: 19, name: 'Puma Running Shoes', price: 3200, description: 'Lightweight running shoes with cushioned soles' },
        { id: 20, name: 'Fastrack Analog Watch', price: 2500, description: 'Stylish analog wristwatch with durable strap and water resistance' }
    ];

    getProducts() {
        return this.products;
    }


}
