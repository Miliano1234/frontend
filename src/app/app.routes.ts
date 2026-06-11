import { Routes } from '@angular/router';

import { agentGuard, authGuard } from './core/guards/auth.guard';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page';
import { FavoritesPageComponent } from './pages/favorites-page/favorites-page';
import { HomePageComponent } from './pages/home-page/home-page';
import { LoginPageComponent } from './pages/login-page/login-page';
import { MapExplorerPageComponent } from './pages/map-explorer-page/map-explorer-page';
import { PropertyDetailPageComponent } from './pages/property-detail-page/property-detail-page';
import { RegisterPageComponent } from './pages/register-page/register-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'EstateElite | Properties',
  },
  {
    path: 'properties/:id',
    component: PropertyDetailPageComponent,
    title: 'EstateElite | Property Details',
  },
  {
    path: 'map',
    component: MapExplorerPageComponent,
    title: 'EstateElite | Map Explorer',
  },
  {
    path: 'favorites',
    component: FavoritesPageComponent,
    canActivate: [authGuard],
    title: 'EstateElite | Favorites',
  },
  {
    path: 'dashboard',
    component: DashboardPageComponent,
    canActivate: [agentGuard],
    title: 'EstateElite | Dashboard',
  },
  {
    path: 'login',
    component: LoginPageComponent,
    title: 'EstateElite | Login',
  },
  {
    path: 'register',
    component: RegisterPageComponent,
    title: 'EstateElite | Register',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
