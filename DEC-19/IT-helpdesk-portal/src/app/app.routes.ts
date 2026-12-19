import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';
import { Home } from './home/home';
import { Admin } from './admin/admin';
import { Login } from './login/login';
import { AccessDenied } from './access-denied/access-denied';
import { Ticket } from './ticket/ticket';
import { Summary } from './summary/summary';
import { ViewDetails } from './view-details/view-details';

export const routes: Routes = [
    {path: 'home', component: Home},
    {
        path: 'dashboard', 
        loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
        
        canActivate: [authGuard],

        children:[
            {path: 'tickets', component: Ticket},
            {path: 'summary', component: Summary},
            {path: 'tickets/:id', component: ViewDetails}
        ]
    },
    {
        path: 'admin', 
        component: Admin,
        canActivate: [adminGuard]
    },
    {path: 'login', component: Login},
    {path: 'access-denied', component: AccessDenied},
    {path: '**', redirectTo: 'home', pathMatch: 'full'}
];
