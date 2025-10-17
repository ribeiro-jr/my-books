import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: async () => {
            return (await import('./pages/home/home.component')).HomeComponent
        }
    },
    {
        path: 'login',
        loadComponent: async () => {
            return (await import('./pages/login/login.component')).LoginComponent
        }
    },
    {
        path: 'books',
        canActivate: [authGuard],
        loadChildren: async () => {
            return (await import('./pages/books/book.routes')).routes
        }
    },
    {
        path: 'contact',
        loadComponent: async () => {
            return (await import('./pages/contact/contact.component')).ContactComponent
        }
    },
];
