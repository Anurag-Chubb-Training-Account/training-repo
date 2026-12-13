import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { CartComponent } from './components/cart/cart.component';
import { PaymentComponent } from './components/payment/payment.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Kartly - Home' },
  { path: 'products', component: ProductsComponent, title: 'Kartly - Products' },
  { path: 'about', component: AboutComponent, title: 'Kartly - About us' },
  { path: 'contact', component: ContactComponent, title: 'Kartly - Contact us' },
  { path: 'cart', component: CartComponent, title: 'Kartly - Your cart' },
  { path: 'payment', component: PaymentComponent, title: 'Kartly - Payment' },
  { path: '**', redirectTo: '' }
];
