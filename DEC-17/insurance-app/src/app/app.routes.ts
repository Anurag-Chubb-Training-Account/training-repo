import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PoliciesComponent } from './components/policies/policies.component';
import { PolicyDetailsComponent } from './components/policy-details/policy-details.component';
import { AboutComponent } from './components/about/about.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // empty URL -> /home
  { path: 'home', component: HomeComponent, title: 'Home | SafeHarbor' },
  { path: 'policies', component: PoliciesComponent, title: 'Policies | SafeHarbor' },
  { path: 'policy-details/:id', component: PolicyDetailsComponent, title: 'Policy details | SafeHarbor' },
  { path: 'about', component: AboutComponent, title: 'About | SafeHarbor' },
  { path: '**', component: PageNotFoundComponent, title: 'Page not found | SafeHarbor' } // invalid URL
];
