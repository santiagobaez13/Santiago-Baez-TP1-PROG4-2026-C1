import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

export const guestGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const { data } = await authService.supabase.auth.getUser(); // Nat me rompio el codigo en el sprint 3 entonces tuve que crear esto :D

  if (!data.user) {
    return true;
  }

  return router.navigateByUrl('/home'); 
};






