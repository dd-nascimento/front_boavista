import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Home } from './home/home';
import { MainLayout } from './layouts/main-layout/main-layout';
import { authGuard } from './core/auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },

    {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
            { path: 'home', component: Home },
            {
                path: 'pedidos',
                loadChildren: () =>
                    import('./features/pedidos/pedidos.routes')
                        .then(m => m.PEDIDOS_ROUTES)
            }
        ]
    }
];