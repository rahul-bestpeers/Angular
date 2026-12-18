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
- Preloading = combination of lazy and eagers, first load the initial/eager loading components and then loads the lazy loaded component in the background. this is configured in <app.config.ts> by passing 2nd parameter as "withPreloading(PreloadAllModules)" in provideRouter.

# When to use ngOnInit()

- Angular runs ngOnInit() once right after the constructor executes and after all @Input() data-bound properties have received their initial values. Use it when you need to:
• Read @Input() values. Input properties are undefined inside the constructor, so any setup logic relying on them belongs in ngOnInit().
• Fetch initial data. Make HTTP/API calls through injected services to populate your component.
• Set up subscriptions. Subscribe to observables or route parameters before the view renders.

```js
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  template: `<p>Welcome, {{ username }}</p>`
})
export class UserProfileComponent implements OnInit {
  @Input() userId!: number;
  username = '';

  // Keep the constructor lightweight (mainly for dependency injection)
  constructor() {}

  // Runs once after userId is initialized
  ngOnInit(): void {
    this.loadUser(this.userId);
  }

  private loadUser(id: number): void {
    // Initialization or API fetch logic here
  }
}
```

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
-  effect are useful for things like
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

# Signal for communication b/w components
- older - @input, @output, @model
- input() = send data from parent to child or allow child to receive data from parent
   - value are readonly in child component and cannot be changed inside child component using set or update.

- output() = to send events or data back to parent component.
   - used to nofity the parent component that event has occured in child component.
   - communicate's event

- model() = enable two way data binding b/w parent and child 
   - model signal is writable in child component
   - share and update value b/w parent and child component
   - communicate value bidirectional


# input vs output vs model

## input() - Receive Data from Parent
- Creates an Input Signal = Stores the value received from the parent as a Signal.
- Receives data from the Parent Component =  Allows the parent to pass a value to the child.
- Read the value using inputSignal() Call the Signal like a function to read its current value
- Read-only in the Child Component = The child can read the value but cannot directly change it.
- Use input.required() when the value is mandatory Ensures the parent must provide a value to the child.

## output() - Emit Events to Parent
- Creates an Output = Creates a communication channel for the child to notify the parent.
- Used to notify the Parent Component = The child can inform the parent when something happens.
- Emit events using .emit() = The child triggers the output by calling .emit().
- Can emit a value with the event = The Child can send data along with the event ..
- Parent listens using event binding = The Parent handles the event using (eventName) syntax.

## model() - Two-Way Value Binding
- Creates a writable Model Signal = Creates a Signal that can be both read and updated.
- Value can be read and updated = Both the parent and child can participate in changing the value.
- Supports two-way binding = Changes made by either side can be reflected on the other side.
- Use set() and update() to change the value = Use these methods to update the Model Signal in the child.
- Works with [( ... )] syntax = Enables Angular's two-way binding syntax for component values.


# signal part -3 [5 Ways of Component Communication]
- input() = Parent-to-Child Communication
- output() = Child-to-Parent Communication [through-Event]
- model() = Two-Way Communication
- Service + Signal = Communication Between Unrelated Components
- viewChild() = Direct Access to the Child Component

## ngmodel vs model
ngmodel = two way binding with form control and is part of angular form api
model =two way binding b/w parent-child component and is signal based api 

## Service + Signal
- see cartservice and signal component or parent-component for notifications 


# Services and Dependency Injection
- cleaner, reusable and maintainable
- share data and functiona for multiple communication 4th one of above 5 communication
- hat is Service?
- A service is a reusable class that contains shared data, business logic, or functionality that can be used by different parts of our application.

# Httpclient
- sync
- see code with commit id[ff45610fdcc605fed6f58971d62a494933ecb902]

```js
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Post } from '../model/post';

@Service()
export class PostService {
  http = inject(HttpClient);
  postUrl = `https://jsonplaceholder.typicode.com/posts`;

  getPosts() {
    return this.http.get<Post[]>(`${this.postUrl}?_limit=5`);
  }

  createPost(post: Omit<Post, 'id'>) {
    return this.http.post(`${this.postUrl}`, post);
  }

  updatePost(id: number, post: Post) {
    return this.http.put(`${this.postUrl}/${id}`, post);
  }
  deletePost(id: number) {
    return this.http.delete(`${this.postUrl}/${id}`);
  }
}
```
# Types of Resource API:
- async
1. resource() = General async operations using a promise-based loader. [resource()]
2. rxResource() = Async operations where the data source is an RxJS Observable. [rxResource()]
3. httpResource() = Reactive HTTP requests using Angular HttpClient. [httpResource()]


 resourceAPI vs httpResource API
| **Resource()**                                           | **httpResource()**                       |
| -------------------------------------------------------- | ---------------------------------------- |
| General-purpose asynchronous resource.                   | HTTP-focused asynchronous resource.      |
| Works with custom asynchronous operations.               | Designed specifically for HTTP requests. |
| Developer provides the loader function.                  | Angular handles the HTTP request.        |
| Can use `fetch()` or other async APIs.                   | Uses Angular `HttpClient`.               |
| Imported from `@angular/core`.                           | Imported from `@angular/common/http`.    |
| Suitable for fetching data from different async sources. | Suitable for REST API communication.     |

**Interview tip:**

- `resource()` → Use when you want to load data using any custom async operation.
- `httpResource()` → Use when you specifically want to make HTTP requests using Angular's `HttpClient`.

 **httpResource()**  Methods
- postResource.reload()
- postResource.isLoading()
- postResource.error()
- postResource.hasValue()
- postResource.value()



# HTTP interceptors
- ng g interceptor [name or path]

- Common Use Cases:
01. Adding Authentication Headers
02. JWT Authentication
03. Logging Requests & Response
04. Global Error Handling
05. Showing loading Indicators
06. Retry or Caching Logic

## Types of HTTP interceptors
1.  Functional Interceptors
   Use HttpInterceptorFn; recommended for modern Angular applications.
   - HTTP interceptors **request are immutable**
   - have to register in app.config.ts file. provideHttpClient(withInterceptors([generated interceptor, errorInterceptor, loggingInterceptor])), //! seee all three working for understanding.
   - **angular call the inceptors in the order the are registered and back in the reverse order.**
   - **next(req) = return observable so we have to use pipe and in that i can use tap if i want to inspect the event coming from the observable. [obervable here is a http stream]**
   - In fn interceptor use **inject** to make use of any services.
   
2. DI-based/Class Interceptors
   Use the HttpInterceptor interface and a class; the older/traditional approach.

# Forms
- Template-driven Forms: simpler forms using directives such as [(ngModel)]
- Signal Forms: Angular's newer signal-based forms approach, designed around Signals.
   - see image **signalform in public directory**
   eg profileModel = signal({
         name:
         email:
      });
      profileForm  = form(this.profileModel);

- Reactive Forms: Form logic is defined in TypeScript using FormControl, FormGroup, FormArray, etc.
   eg profileForm = this.fb.group({
         name: ['', Validators.required],
         email: ['', Validators. email]
         });
   
# Template-Driven vs Reactive Form
Template-Driven Forms : These forms are created using HTML templates and are suitable for simple forms.
Reactive Forms : These forms are created programmatically using the FormControl and FormGroup classes and are suitable for complex forms.


# Signal Forms
- see home component and image


# Reactive forms
Building Blocks :
- FormControl = A single form control (e.g. input field, checkbox)
- FormGroup: = A group of form controls (e.g. a form with multiple fields)
- FormArray: = An array of form controls or groups (e.g. a list of phone numbers)

- See Reactive-form 1 = formGroup and formContrl
- see reactive-form 2 = formBuilder and formArray

- What are Angular Forms ?
- Angular Forms is a module in the Angular framework that provides a way to handle user input and validate form data. They offer a robust and scalable way to manage forms in Angular applications.

- When to use Angular Forms ?
   - Complex Form Validations
   - Large-Scale Applications
   - Dynamic Form Generation
   - Two-Way Data Binding


# Template driven Form
- In this we have to create lots of variable for multiple fields separately so to avoid thi we can create **data model file** which can be created using two approaches **class or interface**
- class is when methods are also needer
- interface when only needs to define shape or structure of data.
so both interface and class are used to represend **Data Models** in angular

- ng g i [name]

## Advantages :
1. Easy to Use : Minimal setup required.
2. Rapid Prototyping : Quick creation and testing
3. Simple Validation : Easy error handling.
4. Less Code Required : Reduced Development Timeline
5. Easy Data Binding : Automatic Connection to data models
6. Development : Streamlined development process.

## Disadvantages :
1. Limited Control : Customization is restricted.
2. Difficult Debugging : Hard to identify issues.
3. Limited Reusability : Component aren't reusable.
4. Tight Coupling : Logic is hard to change.
5. Not Suitable for complex Forms : Can't handle complexity.
6. Limited Unit Testing Capability : Testing is Challenging.

## novalidate attribute is useful for:
1. Custom Validation: Disable browser validation for custom JavaScript validation.
2. Server-Side Validation: Bypass client-side validation for server-side checks.
3. Progressive Enhancement: Fallback for older browsers without HTML5 validation.


# Pipes
1. Built in pipes
2. custom pipes
3. pure and impure pipe
4. Pipes usage with signal and control flow

1.Built-in pipes to use builti in pipe either 
- for all pipes = import { CommonModule } from '@angular/common';
- for specific pipe = import { UpperCasePipe } from '@angular/common';

## What are Pipes ?
- Pipes are mainly used to transform data for display without changing the original value.
- Angular Pipes are a powerful tool for transforming and formatting data in Angular templates.
- A pipe takes data as input, transforms it, and returns the transformed data for display.
1. UpperCase
   {{ title | uppercase }}

2. LowerCase
   {{ title | lowercase }}

3. TitleCase
   {{ title | titlecase }}

4. Slice
   {{ arr | slice:0:5 }}

5. Currency
   {{ price | currency }}

6. Currency (INR)
   {{ price | currency:'INR' }}

7. Percent
   {{ discount | percent }}

8. Number
   {{ price | number }}

9. Decimal
   {{ price | number:'1.2-2' }}

10. Date
    {{ date | date }}

11. Date (Custom)
    {{ date | date:'dd/MM/yyyy' }}

12. Date (Medium)
    {{ date | date:'medium' }}
    1. Default
   {{ date | date }}

   2. Short
      {{ date | date:'short' }}

   3. Medium
      {{ date | date:'medium' }}

   4. Long
      {{ date | date:'long' }}

   5. Full
      {{ date | date:'full' }}

   6. Short Date
      {{ date | date:'shortDate' }}

   7. Medium Date
      {{ date | date:'mediumDate' }}

   8. Long Date
      {{ date | date:'longDate' }}

   9. Full Date
      {{ date | date:'fullDate' }}

   10. Short Time
      {{ date | date:'shortTime' }}

   11. Medium Time
      {{ date | date:'mediumTime' }}

   12. Long Time
      {{ date | date:'longTime' }}

   13. Full Time
      {{ date | date:'fullTime' }}

   14. Custom Date (DD/MM/YYYY)
      {{ date | date:'dd/MM/yyyy' }}

   15. Custom Date (MM/DD/YYYY)
      {{ date | date:'MM/dd/yyyy' }}

   16. Year
      {{ date | date:'yyyy' }}

   17. Month
      {{ date | date:'MMMM' }}

   18. Short Month
      {{ date | date:'MMM' }}

   19. Day
      {{ date | date:'dd' }}

   20. Day Name
      {{ date | date:'EEEE' }}

   21. Short Day Name
      {{ date | date:'EEE' }}

   22. Time (12-hour)
      {{ date | date:'hh:mm:ss a' }}

   23. Time (24-hour)
      {{ date | date:'HH:mm:ss' }}

   24. Date and Time
      {{ date | date:'dd/MM/yyyy HH:mm:ss' }}

25. UTC Timezone
    {{ date | date:'medium':'UTC' }}

13. Async
    {{ posts | async }}

14. JSON
    {{ userObj | json }}

15. KeyValue
    {{ userObj | keyvalue }}

16. i18nPlural
    {{ items | i18nPlural: pluralMap }}

17. i18nSelect
    {{ gender | i18nSelect: genderMap }}

18. Pipe Chaining
    {{ title | slice:0:8 | lowercase | uppercase | titlecase }}

19. Custom Pipe
    {{ title | custom }}

# Custom pipes

Types of Pipes :
- Pure Pipes:
   - A pure pipe runs when Angular detects a relevant change in its input.
   - recommended becoz of opposite of 2nd point of impure pipes.
- Impure Pipes: 
   - Impure pipes can run more frequently and may affect application performance.
   - run at every change detection cycle doesnot matter input reference has changed or not.
   - effect application perfomance

```js
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trucatePipe',
  pure:true // this is true by default 
})
export class TrucatePipePipe implements PipeTransform {
  transform(value: string, limit: number = 30): string {
    if (value) {
      return value.length > 30 ? value.substring(0, limit) + '...' : value;
    }
    return '';
  }
}
```

# Life cycle hooks
- Lifecycle hooks are a series of methods that Angular calls at different stages of a component's life cycle. 
- These hooks allow developers to execute specific code at specific points, such as when a component is initialized, updated, or destroyed.

- 8 Lifecycle hook methods and 2 modern render call back



# QUESTION ASKED


 <!-- Angular and RxJS -->
- What are Standalone Components in Angular?
- What is ViewEncapsulation in Angular?
- What are Angular Pipes?
- What are Angular Signals?


- What is the difference between tap() and pipe()?
- What is the Angular 22 release date?
- What is the difference between <span> and <div>?
- Can we change their default behavior using CSS?
- What is strict in TypeScript?
- What is Angular change detection?
- What are Angular Signals?
- What is the Angular component lifecycle?
- What is the Angular application lifecycle?
- Where can we perform initialization when starting an Angular application?
- What is Dependency Injection (DI) in Angular?
- How can we optimize Angular application performance?
- What is lazy loading in Angular?
- What are the benefits of Angular CLI?
- What are HTTP interceptors in Angular?
- How do we prepare data for Angular components?
- Does ngOnInit() run before other lifecycle hooks?
- How do we implement a singleton service in Angular?
- What is the difference between a Promise and an Observable?
- How do we configure and use Observables in Angular?
- How do we convert an Observable into a Promise?
- What are the most commonly used RxJS operators?
- What is [(value)] in Angular?
- How do we implement two-way binding in a child component?
- In the child component, where does the value come from?
- On the first and second clicks, what values are emitted by the child component?
- What is the difference between git fetch and git pull?
- How do we prepare data for Angular components without NgRx?
- How do we prepare data for components entered through routing?
- How do we prepare or fetch data before entering a routed component?

- Angular 17 / SSO / AWS: We have an e-commerce application with high sales traffic. How can we automatically manage EC2 instances during high traffic and scale down when traffic decreases?


- Angular Route Guards
- Angular latest features
- Angular Signals – Working
- Standalone vs Regular Components
- NgRx – State Management
- Dependency Injection (DI)
- Memory Leak Prevention
- View Encapsulation – CSS Isolation
- Route Guards – Authentication
- APP_INITIALIZER
- Lazy Loading
- Parallel API Calls
- `combineLatest`
- Route Resolvers
- Path Params vs Query Params
- BehaviorSubject vs ReplaySubject
- `forRoot()` vs `forChild()`
 How do you filter users based on role and combine first name and last name?
- How do you trigger an API call for every user ID using RxJS?
- What is the difference between switchMap, mergeMap and concatMap?

Here are clear, interview-ready answers to each question—including the exact reasoning interviewers look for and a quick note on how **standalone components** fit into modern Angular.

---

### 1. How do Angular modules work?

An Angular module (`@NgModule`) is a TypeScript class decorated with `@NgModule` that acts as a **compilation context and organizational container** for a cohesive block of code—grouping components, directives, pipes, and services.

* **Compilation scope:** Angular compiles templates according to the module that declares a component. If a component template uses a directive (like `*ngIf` or `*ngFor` from `CommonModule`) or another component's selector, Angular looks for those declarations in the current module's `declarations` and its `imports`.
* **Encapsulation & boundaries:** Declarations inside an `NgModule` are private to that module unless explicitly listed in `exports`.
* **Modern Angular context:** Standalone components are now the recommended default for new Angular applications, so you no longer *have* to wrap every component in an `NgModule`. However, interviewers still test `NgModule` scoping rules heavily because they appear in existing enterprise codebases and test how well you understand Angular's compiler and dependency injection (DI) boundaries.

---

### 2. What is the purpose of `imports`, `exports`, and `providers` in Angular modules?

| Metadata Property | Purpose in an Interview Answer |
| --- | --- |
| **`imports`** | Makes the **exported** components, directives, and pipes of *other* modules available to templates of components declared in *this* module. *(Note: Importing a module does **not** automatically re-export its items to modules that import yours.)* |
| **`exports`** | Exposes *this* module's own declared components, directives, or pipes—or re-exports items from imported modules—so other modules that import this module can use them in their templates. |
| **`providers`** | Registers services or tokens with Angular's dependency injection system. In modern Angular, `providedIn: 'root'` is preferred for tree-shakable singletons, while module `providers` is used for module-scoped or legacy registrations. |

---

### 3. If Module A contains Components B and C but exports only B, can Module D use Component C when it imports Module A?

**No.** Module D **cannot** use Component C in its templates.

* **Why:** Declaring Component C in Module A makes C visible inside Module A's own templates and to other components declared in Module A, **not** to external modules.
* **Rule:** An importing module (Module D) only gains access to what Module A explicitly lists in its `exports` array. Because only B is exported, B is available to Module D while C remains encapsulated inside Module A.

---

### 4. If Module A imports Module B and Module C also imports Module B, can Module C use Module A?

**No—not just because both import Module B.** Importing the same third module (Module B) creates **no direct visibility or relationship** between Module A and Module C.

* **Why:** Module `imports` are **not transitive** in that sideways way. Module B exposes its exports to Module A and to Module C separately; it does not merge Module A and Module C together.
* **How Module C *can* use Module A:** Module C must explicitly list Module A in Module C's own `imports` array (and Module A must `export` the specific components, directives, or pipes it wants Module C to use). Also be careful not to create a **circular import** (Module A imports Module C while Module C imports Module A).

---

### Quick Interview Summary Checklist

1. **Explain `NgModule**` as a compilation boundary and feature organizer, noting modern standalone components as well.
2. **Distinguish template scope (`declarations`, `imports`, `exports`) from DI (`providers`)**.
3. **Default to "No"** when an interviewer asks whether an unexported declaration or a sibling importer is automatically visible.





