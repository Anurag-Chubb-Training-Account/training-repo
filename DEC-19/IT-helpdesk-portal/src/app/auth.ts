import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/internal/operators/tap';
import { switchMap, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

interface LoginResponse {
    accessToken: string;
}

interface UserProfile{
    username: string;
    firstName: string;
    role: string;
}

@Service()
export class Auth {

    http = inject(HttpClient);
    router = inject(Router);

    token = signal(localStorage.getItem('accessToken') ?? '');

    role = signal(localStorage.getItem('role') ?? '');

    username = signal(localStorage.getItem('username') ?? '');

    isLoggedIn = computed(() => this.token() !== '');

    
    login(username: string, password: string) {
        return this.http.post<LoginResponse>(
            'https://dummyjson.com/auth/login',
            {username, password}

        ).pipe(
            tap(response => {
                localStorage.setItem('accessToken', response.accessToken);
                this.token.set(response.accessToken);
            }),

            switchMap(() => 
                this.http.get<UserProfile>(
                    'https://dummyjson.com/auth/me'
                )
            
            ),

            tap(user => {
                this.role.set(user.role);
                this.username.set(user.username);
                localStorage.setItem('role', user.role);
                localStorage.setItem('username', user.username);
            }),

            catchError(error => {

                this.logout();

                return throwError(() => error);
            })

        )
    }

    logout() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('role');
        localStorage.removeItem('username');
        this.token.set('');
        this.role.set('');
        this.username.set('');

        this.router.navigate(['/login']);
    }
}
