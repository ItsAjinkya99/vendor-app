import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';
import { map, catchError, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);
 /*  const user = localStorage.getItem('user');
  console.log("auth guard called", user) */
  /* if (user) {
    return true
  } else { */
    return authService.checkAuthStatus().pipe(
      map((isAuth) => {
        console.log('Auth status:', isAuth);
        if (isAuth) {
          router.createUrlTree(['/home']);
          return true
        } else {
          console.log('User is not authenticated, redirecting to login');
          router.createUrlTree(['/login']);
          return false
        }
      })
    );
  // }



};
