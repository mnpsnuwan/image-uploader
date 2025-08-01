import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import {PageNotFoundComponent} from "./components/page-not-found/page-not-found.component";
import {LoginRedirectsComponent} from "./components/login-redirects/login-redirects.component";
import {HomeComponent} from "./components/home/home.component";
import {RouteProductComponent} from "./components/route-product/route-product.component";
import {ProductListComponent} from "./products/product-list/product-list.component";
import {ProductDetailsComponent} from "./products/product-details/product-details.component";

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Home' },
  {
    path: 'route-product',
    component: RouteProductComponent,
    children: [
      {
        path: 'products',
        component: ProductListComponent,
        title: 'Routing Products',
      },
      { path: 'products/:id', component: ProductDetailsComponent },
    ],
  },

  {
    path: 'auth',
    loadComponent: () => import('./components/auth/auth.component').then(m => m.AuthComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },

  { path: 'login-redirect', component: LoginRedirectsComponent },
  { path: '**', component: PageNotFoundComponent },
];
