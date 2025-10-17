import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService)
  const token = authService.getToken()

  const newRequest = req.clone({
    setHeaders: {
      'Authorization': `Bearer ${token}`
    }
  })
  return next(newRequest);
};
