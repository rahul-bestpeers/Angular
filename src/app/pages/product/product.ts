import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink], //
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit{
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute)

  // // 2. passing Route parameter using Navigate()
  // // Route parameter with Navigate()
  // viewDetails(productId: number) {
  //   // console.log(productId);
  //   this.router.navigate(['pages/product-details', productId]);
  // }

  //3. Reading query parameter using RouterLink
  /**
   * queryParamMap is a OBSERVABLE so will have to subscrite to get value
   * */
  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe((params)=>{
      // console.log("params", params)
      const category = params.get('category')
      const sort = params.get('sort')
      // console.log(category, sort)
    })
  }

    // 4. passing Route parameter using Navigate()
  // Route parameter with Navigate()
  viewDetails(category: string) {
    console.log(category);
    this.router.navigate(['pages/products', category], { // 2nd object parameter make the category as query param
      queryParams:{
        category:category
      }
    });
  }
}
