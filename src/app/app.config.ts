import {
  ApplicationConfig,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth-interceptor';
import { errorInterceptor } from './interceptors/error-interceptor';
import { loggingInterceptor } from './interceptors/logging-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // provideRouter(routes)
    provideRouter(routes, withPreloading(PreloadAllModules)), // 2nd para is for preloading technique see readme.md
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor, loggingInterceptor])), // this make http client available to angular's DI
    // Before angular 22 => APP_INITIALIZER is the older dependency injection token
    provideAppInitializer(() => {
      localStorage.setItem('token', 'demo-token-123');
    }),
  ],
};
