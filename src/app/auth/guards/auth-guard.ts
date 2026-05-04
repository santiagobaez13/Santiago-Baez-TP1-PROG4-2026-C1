import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const { data } = await authService.supabase.auth.getUser();

  if (data.user) {
    return true;
  } else {
    return router.navigateByUrl('/auth/login');
  }
};  