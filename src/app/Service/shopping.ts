import { Service, signal } from '@angular/core';

@Service()
/**
- this decorator provides the service at the root level by default 
- old angular version approach
    @Injectable({
    providedIn: 'root'
    })
- this is not a complete replaceable and 
- it is still available when we need constructor based DI or advanced provider configuration.
- it just depends on usecase when to use what.
*/
export class Shopping {
  cartCount = signal(0);

  addToCart() {
    this.cartCount.update((u) => u + 1);
  }
}
