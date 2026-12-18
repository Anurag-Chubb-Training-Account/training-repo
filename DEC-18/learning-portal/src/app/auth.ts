import { Service, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class Auth {
    router = inject(Router);
    isLoggedIn = signal<boolean>(false);

    login(username: string, password: string): boolean {
        if(username === 'admin' && password === '1234') {
            this.isLoggedIn.set(true);
            return true;
        }
        return false;
    }

    logout() {
        this.isLoggedIn.set(false);
        this.router.navigate(['/login']);
    }
}
