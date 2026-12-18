import { inject } from '@angular/core/primitives/di';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router)

  if(auth.isLoggedIn() === true){
    return true;
  }

  return router.createUrlTree(['/login']);

};
