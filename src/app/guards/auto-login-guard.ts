import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';
import { map } from 'rxjs';

export const autoLoginGuard: CanMatchFn = (route, segments) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.checkAuthStatus().pipe(
    map((isAuth) => {
      console.log('Auth status:', isAuth);
      return isAuth ? true : router.createUrlTree(['/login']);
    })
  );
};
