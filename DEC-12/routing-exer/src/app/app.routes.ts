import { Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
    {path:'products', component: Products},
    {path:'products/:id', component: ProductDetails},
    {path:'**', component: Notfound}
];
