import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { About } from './pages/about/about';
import { Product } from './pages/product/product';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ProductDetail } from './product-detail/product-detail';
import { Dashboard } from './pages/dashboard/dashboard';
import { DashboardHome } from './pages/dashboard-home/dashboard-home';
import { Profile } from './pages/profile/profile';
import { Setting } from './pages/setting/setting';
import { Order } from './pages/order/order';

/**
- module based app use loadchildren <loadChildren>
- standalone component based app use lazyloading <loadComponent>
*/

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/login',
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
    path: 'pages/product',
    component: Product,
  },
  {
    path: 'pages/product-details/:id', // id route parameter and : means id is dynamic
    component: ProductDetail,
  },
  {
    // since dashboards has its child component so it will have its own RouterOutlet
    path: 'pages/dashboard',
    component: Dashboard,
    children: [
      {
        path: '',
        redirectTo: 'dashboard-home',
        pathMatch: 'full',
      },
      {
        path: 'dashboard-home',
        component: DashboardHome,
      },
      {
        path: 'profile',
        component: Profile,
      },
      {
        path: 'setting',
        component: Setting,
      },
      {
        path: 'order',
        component: Order,
      },
    ],
  },
  //   wild card route should always be at last
  {
    path: '**',
    component: PageNotFound,
  },
];
