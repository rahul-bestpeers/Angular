/*
====================================================
ANGULAR ROUTING - ROUTERLINK DIFFERENCES
====================================================

// 1. Relative Navigation
<li routerLink="pages/product">Contact</li>
// Navigates relative to the current route.
// Does not start with '/'.
// Example: Current route = /dashboard
// Result = /dashboard/pages/product


// 2. Absolute / Static Navigation
<li routerLink="/pages/product">Contact</li>
// Navigates from the application root.
// Starts with '/'.
// Best for fixed/static routes.
// Result = /pages/product


// 3. Property Binding / Expression-Based Navigation
<li [routerLink]="productRoute">Contact</li>
// Route comes from a TypeScript variable or expression.
// Example in TS:
// productRoute = '/pages/product';
// Useful when the route is stored in a variable.


// 4. Array-Based / Dynamic Navigation (Recommended)
<li [routerLink]="['/pages/product', productId]">Contact</li>
// Uses an array to construct the URL.
// Supports dynamic route parameters.
// Example in TS:
// productId = 101;
// Result = /pages/product/101


====================================================
IMPORTANT ROUTER IMPORTS - STANDALONE APPROACH
====================================================

// 1. app.routes.ts

import { Routes } from '@angular/router';
// Routes: Used to define application routes.


// 2. app.config.ts

import { provideRouter } from '@angular/router';
// provideRouter(): Registers/configures routes in standalone applications.


// 3. app.component.ts

import { RouterLink } from '@angular/router';
// RouterLink: Enables navigation through HTML templates.

import { RouterOutlet } from '@angular/router';
// RouterOutlet: Placeholder where routed components are rendered.


// 4. Other important router imports

import { Router } from '@angular/router';
// Router: Used for programmatic navigation from TypeScript.
// Example: this.router.navigate(['/product', 101]);

import { ActivatedRoute } from '@angular/router';
// ActivatedRoute: Access current route parameters and query parameters.
// Example: this.route.snapshot.paramMap.get('id');

import { RouterLinkActive } from '@angular/router';
// RouterLinkActive: Adds CSS class to the currently active route.

import { withRouterConfig } from '@angular/router';
// withRouterConfig(): Configures router behavior.

====================================================
IMPORTANT ROUTING METHODS
====================================================

// Static route
{ path: 'product', component: ProductComponent }

// Dynamic route
{ path: 'product/:id', component: ProductComponent }

// Wildcard route (Page Not Found)
{ path: '**', component: NotFoundComponent }

// Default route / Redirect
{ path: '', redirectTo: 'product', pathMatch: 'full' }

// Query parameters
<a [routerLink]="['/product']"
   [queryParams]="{ category: 'mobile' }">
   Products
</a>
// Result: /product?category=mobile


====================================================
NGMODULE-BASED ROUTING (OLDER APPROACH)
====================================================

import { NgModule } from '@angular/core';
// NgModule: Defines an Angular module.

import { RouterModule, Routes } from '@angular/router';
// RouterModule: Provides routing functionality.
// Routes: Defines application routes.

// RouterModule.forRoot(routes)
// Registers root application routes.

// RouterModule.forChild(routes)
// Registers feature-module routes.


====================================================
QUICK INTERVIEW REVISION
====================================================

// routerLink       -> Template-based navigation.
// Router           -> Programmatic navigation.
// RouterOutlet     -> Displays routed components.
// ActivatedRoute   -> Reads route parameters.
// RouterLinkActive -> Highlights active navigation.
// Routes           -> Defines application routes.
// provideRouter()  -> Configures standalone routing.
// forRoot()        -> Configures root NgModule routing.
// forChild()       -> Configures feature-module routing.
// path: ':id'      -> Dynamic route parameter.
// queryParams      -> Passes query-string parameters.

====================================================
*/

# TYpes of loading

- Eager = small apps- loads all component on app start works by default in route.ts without any extra config
- Lazyload or loadchildre = only when component is on viewport or on demand loading.
   - module based app use loadchildren
   - standalone component based app use lazyloading
- Preloading = combination of lazy and eagers, first load the initial/eager loading components and then loads the lazy loaded component in the background

# Types of Routeguards
- canActivate - user can access any route or not
- canActivateChild = protect child or nested routes
- canDeactivate - wheather a user can leave the current route [eg.unsaved-form]
- canMatch - wheather route shall be considered while matching other similar routes
 # setup guard
ng g guard guards/auth

- routeguards doesnot protect completely if backend doesnot impl it.

# Directives

- A directive is a class in Angular that allows us to add custom behavior to elements or change their appearance and structure in the DOM.

## TYpes of directive
- Component directive - define resuable ui with their own template
   - @Component
   - unlike other directive component directive has its own html template and control its own view.

- Attribute directive - changes appearance or behaviour of an element, component or other directive.
   - ngClass, ngStyle, ngModel
   - need to import **commonModule**  in import array of the component
   - modify the existing element.

- Structural directive - change dom layout by adding or removing element.
   - *ngIf, *ngFor, *ngSwitch
   - need to import **commonModule** in import array of the component

- Built in directive
   - ngClass : Used to dynamically add or remove CSS classes.
   - ngStyle : Used to dynamically apply styles. inline element
   - ngModel : Used for two-way data binding, especially with template-driven form
   - nglf : Traditionally used for conditional rendering.
   - ngFor : Traditionally used to iterate over a collection.
   - ngSwitch: Traditionally used for multiple conditional cases

- Custom Directives:

Definition: User-defined directives that allow us to add custom behavior or modify the appearance or behavior of existing elements in an Angular application.
- mostly act as attribute directive.
- CLI Command: ng g d directive-name
- Common APIs: ElementRef, HostListener, & inject()

## Modern Directive - control flow
=> need not to import **commonModule**  
- @if
- @else
- @else if
- @for
- @empty
- @switch

# Templates

## Template expression
   - define variable in component and use in html file
   - eg interpolation => {{}}
   - usage is as follow inside the template expression {{quantity **operator** price}}
      - airthmetic operation: +,-,*,/,%  eg 
      - comparison operator: >,<,==,===!=,!==,>=,<=
      - ternary operator: true?true:false
      - Nullinsh operator: abc ?? def
      - component method: call c'method directly inside template
   - avoid assingment inside the template expression eg {{name='rahul'}}
   - avoid complex business logic template expression eg {{user.filter(r=>r.v==true)}}

## $event
- event object generated by a dom element
- typing, clicking, keyboard key[keyup,keydown,keypress]

- input => <input (input)=>"valueEntered($event)" />
- to get value from input element =>  const v = (e.target as HTMLInputElement).value;

- keypress => <input (keypress)=>pressedUpkey($event)/>
- to get value from input element =>  const v = e.key;
 
- Event modifiers
- keypress => <input (keyup.Enter)=>methodany()/>
- keypress => <input (keyup.Escape)=>methodany()/>

- to get value from input element =>  const v = e.key;
 

## Template reference variable(#)
- HTML = to access element properties and values.
- Component = to access component instance, properties and methods
- Directives = to access directive instance, properties and methods
- Template = create reference to an <ng-template>


- ViewChild decorator allow to access element, component and directives from component view and ElementRef provide reference to the actual dom element
- ng-template doesnot displayt the content immediately but can be used later when needed.


# Signal
- In angular 22 - onpush is now a default change detection strategy
Why We Need Signal?
> Reactive state management
> Angular can track state changes
> Automatically update the UI when state changes
> More precise and efficient reactivity
> Modern approach to state management in Angular

- Two types of signal
   - writable
   - computed

## writables
- set = to update to any value
- update = new value based on current value 