import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core/primitives/di';
import { Auth } from './auth';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/internal/operators/catchError';
import { throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(Auth);
  const router = inject(Router);

  return next(req).pipe(
    catchError(error => {
      if(error.status === 401 && req.url === 'https://dummyjson.com/auth/me') {

        console.log('Authentication failed');

        auth.logout();

        router.navigate(['/login']);
      }

      return throwError(() => error);
    })
  );
};
