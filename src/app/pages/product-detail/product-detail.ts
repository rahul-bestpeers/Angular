import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

// Component imports – Used for dependencies required by the HTML template. eg RouterOutlet
// TypeScript imports + inject() – Used for services and dependencies required by the component's TypeScript logic. eg ActivatedRoute

@Component({
  imports: [],
  selector: 'app-product-detail',
  styleUrl: './product-detail.css',
  templateUrl: './product-detail.html',
})
export class ProductDetail implements OnInit{
  private activatedRoute = inject(ActivatedRoute)

  // paramMap is a observable so to retrieve its value we have to subscribe to it.
  // this is to read the route paramenter when componenet is initialized
  ngOnInit(): void {
    //! 1. Route parameter with Routerlink
    this.activatedRoute.paramMap.subscribe((param)=>{
      const id = param.get('id') //id is what describe in the route
      // console.log("productId", id)

      // API to fetch the data. 
    })

    //! 2. Route parameter with Navigate()
    // this is done inside product component file
    
  }
}
