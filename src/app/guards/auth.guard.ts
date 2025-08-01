import {inject} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {AuthService} from '../services/auth.service';
import {map, take} from "rxjs";

export const authGuard: CanActivateFn = (route, state) => {
  console.log(route, state);
  const router = inject(Router);
  const authService = inject(AuthService);

  console.log('is loggedin ', authService.isLoggedIn()());

  return authService.isAuthenticated().pipe(
    take(1),
    map(isAuthenticated => {
      if (isAuthenticated) {
        if (state.url === '/auth') {
          // user is already logged in and trying to go to auth page
          router.navigate(['/profile']);
          return false;
        }
        return true;
      } else {
        router.navigate(['/login-redirect']);
        return false;
      }
    })
  );
};


