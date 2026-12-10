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

# computed signal
- computed(()=>return val)
- use to calculate value
- Derived State = Creates a value based on one or more existing Signals.
- Lazy Evaluation = The computed value is evaluated when it is needed.
- Memoization = Angular caches the computed result until its dependencies change.
- Read-Only = A Computed Signal cannot be directly updated using set() or update()
- Automatic Dependency Tracking = Angular automatically tracks the Signals used by the computation.
- computed automatically track **all the signal** which are used inside the computed.


# effect
- effect()
- use to perform action when reactive state changes.
Side Effects = Reactive Side Effects Runs code in response to changes in Signal state.
Logging & APIs = Logging & Browser APIs Can be used for logging or interacting with browser APIs such as localStorage.
Auto Tracking = Automatic Dependency Tracking Angular tracks the Signals read inside the effect.
-  effecte are useful for things like
   - to stored the changed value in browser storage.
   - usecase suppose if the user change the field name and i want to update the admin about this action then effect will came into existence

# Readonly
- asReadonly():
- readonly cannot be change but if the value of source is change then it will automatically reflect in readonly variable.
- Controlled State Access = Allows consumers to read state without changing it.
- Private Writable = State The original Signal remains writable inside its owner.
- Encapsulation = Keeps the internal state protected from direct modification.
- asReadonly() = Creates a read-only view of a Writable Signal.
- Public Readonly State = Other parts of the application receive only read access ..

Angular Signals

# signal + service
- Shared Reactive State = Allows multiple components to react to the same state.
- Private Writable Signals = Keeps state changes controlled inside the service.
- Readonly State = Exposes state safely to consuming components.
- Computed State = Creates derived values from the service's Signals.
- Centralized State Management = Keeps related application state and logic in one place.







