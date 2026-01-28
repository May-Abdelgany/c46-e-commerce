import { ActivatedRoute, Routes } from '@angular/router';
import { UserLayoutComponent } from './core/layouts/components/user-layout/user-layout.component';
import { GuestLayoutComponent } from './core/layouts/components/guest-layout/guest-layout.component';
import { HomeComponent } from './features/pages/home/home.component';
import { LoginComponent } from './core/auth/login/login.components';
import { SignupComponent } from './core/auth/signup/signup.component';
import { CategoriesComponent } from './features/pages/categories/categories.component';
import { ProductsComponent } from './features/pages/products/products.component';
import { CartComponent } from './features/pages/cart/cart.component';
import { ProductsDetailsComponent } from './features/pages/products-details/products-details.component';
import { NotFoundComponent } from './features/pages/not-found/not-found.component';
import { BrandsComponent } from './features/pages/brands/brands.component';
import { authGuard } from './core/guards/auth/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: GuestLayoutComponent,
    children: [
      {
        path: 'login',
        component: LoginComponent,
      },
      {
        path: 'signup',
        component: SignupComponent,
      },
    ],
  },
  {
    path: '',
    component: UserLayoutComponent,
    children: [
      {
        path: 'home',
        canActivate: [authGuard],
        component: HomeComponent,
      },

      {
        path: 'categories',
        canActivate: [authGuard],
        component: CategoriesComponent,
      },
      {
        path: 'cart',
        canActivate: [authGuard],
        component: CartComponent,
      },
      {
        path: 'products',
        canActivate: [authGuard],
        component: ProductsComponent,
      },
      {
        path: 'product-details/:id',
        canActivate: [authGuard],
        component: ProductsDetailsComponent,
      },
      {
        path: 'brand',
        canActivate: [authGuard],
        component: BrandsComponent,
      },
    ],
  },
  { path: '**', component: NotFoundComponent },
];
