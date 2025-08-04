import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { autoLoginGuard } from './guards/auto-login-guard';

export const routes: Routes = [
    {
        path: 'login',
        // canActivate: [autoLoginGuard],
        loadComponent: () => import('./components/login/login').then(m => m.Login)
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'register',
        loadComponent: () => import('./components/register/register').then((m) => m.Register),
    },
    {
        path: 'home',
        canActivate: [authGuard],
        loadChildren: () => import('./components/home/home.routes').then(m => m.HOME_ROUTES)
    },
    { path: '**', redirectTo: '' }
    /* {
        path: 'add-vendor',
        loadChildren: () => import('./pages/add-vendor/add-vendor.module').then(m => m.AddVendorPageModule)
    },
    {
        path: 'addshopitems',
        loadChildren: () => import('./pages/addshopitems/addshopitems.module').then(m => m.AddshopitemsPageModule)
    } */
];
