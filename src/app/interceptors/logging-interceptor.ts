import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';


// ! we can see both outgoing req and response coming to the browser
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('outgoing request:', req.method, req.url); // ! outgoing request
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response) {
        console.log('incoming response:', event.status, req.url); // ! incoming response
      }
    }),
  );
};
