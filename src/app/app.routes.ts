import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { About } from './pages/about/about';
import { Product } from './pages/product/product';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ProductDetail } from './product-detail/product-detail';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/login',
    pathMatch: 'full',
  },
  {
    path: 'pages/login',
    component: Login,
  },
  {
    path: 'pages/register',
    component: Register,
  },
  {
    path: 'pages/about',
    component: About,
  },
  {
    path: 'pages/contact',
    component: Contact,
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
  //   wild card route should always be at last
  {
    path: '**',
    component: PageNotFound,
  },
];
