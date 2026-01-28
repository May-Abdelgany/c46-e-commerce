import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { jwtDecode } from 'jwt-decode';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const platFormId = inject(PLATFORM_ID);
  console.log(isPlatformBrowser(platFormId), 'test');

  if (isPlatformBrowser(platFormId)) {
    const token = localStorage.getItem('userToken')!;
    try {
      jwtDecode(token);
      return true;
    } catch (error) {
      router.navigate(['/login']);
      return false;
    }
  }
  return true;
};
