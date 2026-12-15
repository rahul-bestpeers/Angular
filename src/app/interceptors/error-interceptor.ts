import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

//! next(req) return the observable so to handle this have to use pipe
// ! catchError, throwError is used from rxjs

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      console.log('HTTP ERROR', err.status);
      return throwError(() => err);
    }),
  );
};
