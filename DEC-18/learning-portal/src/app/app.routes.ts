import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { Login } from './login/login';
import { Home } from './home/home';
import { Allcourses } from './allcourses/allcourses';
import { Devcourses } from './devcourses/devcourses';
import { Cloudcourses } from './cloudcourses/cloudcourses';
import { Databasecourses } from './databasecourses/databasecourses';
import { Profile } from './profile/profile';
import { Progress } from './progress/progress';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { 
        path: 'courses', 
        loadComponent: () => import('./courses/courses').then(m => m.Courses),
        children: [
            { path: '', redirectTo: 'all', pathMatch: 'full' },
            { path: 'all', component: Allcourses },
            { path: 'development', component: Devcourses },
            { path: 'cloud', component: Cloudcourses },
            {path:'database', component: Databasecourses }
        ]

     },
     {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
        children:[
            {path:'profile', component: Profile},
            {path: 'progress', component: Progress}
        ]
     },
     {path:'login', component: Login},
     { path: '**', redirectTo: '/home' }
];
