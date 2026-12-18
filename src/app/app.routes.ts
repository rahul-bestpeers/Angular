import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { About } from './pages/about/about';
import { Product } from './pages/product/product';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Dashboard } from './pages/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';
import { dashboardMatchGuard } from './guards/dashboard-match-guard';
import { Signals } from './pages/signals/signals';
import { Parent } from './pages/parent/parent';
import { Child } from './pages/child/child';
import { ParentNew } from './pages/parent-new/parent-new';
import { ChildNew } from './pages/child-new/child-new';
import { HttpResource } from './pages/http-resource/http-resource';
import { ReactiveForm } from './pages/reactive-form/reactive-form';
import { ReactiveForm2 } from './pages/reactive-form-2/reactive-form-2';
import { TemplateDrivenForm } from './pages/template-driven-form/template-driven-form';
import { Pipe } from './pages/pipe/pipe';
/**
- module based app use loadchildren <loadChildren>
- standalone component based app use lazyloading <loadComponent>
*/

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/form-builder',
    pathMatch: 'full',
  },
  {
    // this is lazyloading
    path: 'pages/login',
    // component: Login,
    loadComponent: () => import('./pages/login/login').then((c) => c.Login),
  },
  {
    //default eager loading
    path: 'pages/register',
    component: Register,
  },
  {
    path: 'pages/about',
    // component: About,
    loadComponent: () => import('./pages/about/about').then((c) => c.About),
  },
  {
    path: 'pages/contact',
    // component: Contact,
    loadComponent: () => import('./pages/contact/contact').then((c) => c.Contact),
  },
  {
    path: 'pages/home',
    component: Home,
  },
  {
    path: 'pages/reactiveForm',
    component: ReactiveForm,
  },
  {
    path: 'pages/form-builder',
    component: ReactiveForm2,
  },
  {
    path: 'pages/template-driven-form',
    component: TemplateDrivenForm,
  },
  {
    path: 'pages/signals',
    component: Signals,
  },
  {
    path: 'pages/parent',
    component: Parent,
  },
  {
    path: 'pages/child',
    component: Child,
  },
  {
    path: 'pages/parent-new',
    component: ParentNew,
  },
  {
    path: 'pages/child-new',
    component: ChildNew,
  },
  {
    path: 'pages/product',
    component: Product,
  },
  {
    path: 'pages/http-resource',
    component: HttpResource,
  },
  {
    path: 'pages/product-details/:id', // id route parameter and : means id is dynamic
    component: ProductDetail,
  },
   {
    path: 'pages/pipe',
    component: Pipe,
  },
  {
    // since dashboards has its child component so it will have its own RouterOutlet
    path: 'pages/dashboard',
    // canActivate:[authGuard], //tell angular to check guard before activation the dashboards
    canMatch: [dashboardMatchGuard], // match the route
    // component:Dashboard,
    loadChildren: () =>
      import('./pages/dashboard/dashboards.routes').then((m) => [m.DASHBOARD_ROUTE]),
    // difference in canMatch vs canActive
    // canActivte check wheater the routes is accessible or not
    // canMatch check for matching route if matched then run
  },
  //   wild card route should always be at last
  {
    path: '**',
    component: PageNotFound,
  },
];
