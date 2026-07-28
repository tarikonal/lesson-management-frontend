import { inject } from '@angular/core';
import { Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard = (route: ActivatedRouteSnapshot) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const hasToken = !!localStorage.getItem('accessToken');
    if (!hasToken) {
        authService.logout();
        router.navigate(['/auth/login2']);
        return false;
    }

    // Check role-based access if specified in route data
    const expectedRoles = route.data['roles'] as Array<string>;
    if (expectedRoles && expectedRoles.length > 0) {
        const userRole = localStorage.getItem('userRole');
        if (!userRole || !expectedRoles.includes(userRole)) {
            // Role not authorized, redirect to dashboard
            router.navigate(['/dashboard']);
            return false;
        }
    }

    return true;
};

