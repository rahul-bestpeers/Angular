import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { PostService } from '../service/post-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  /** 1.
  const reqModified = req.clone({ //! req object is immutable
    setHeaders:{
      'X-App-Version': '0.9'
    }
  })
  return next(reqModified);
  **/

  // const postService = inject(PostService)
  // const token = postService.getToken() //reallife eg
  const token = localStorage.getItem('token');
  if (token) {
    const reqModified = req.clone({
      //! req object is immutable
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(reqModified);
  }
  return next(req);
};
