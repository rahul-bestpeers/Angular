import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

export const dashboardMatchGuard: CanMatchFn = (route, segments) => {
  const router = inject(Router);
  const isLoggedIn = true

  return isLoggedIn ? true : router.createUrlTree(['pages/login']);
};
