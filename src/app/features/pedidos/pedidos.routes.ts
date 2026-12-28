import { Routes } from "@angular/router";
import { CriarPedido } from "./pages/criar-pedido/criar-pedido";

export const PEDIDOS_ROUTES: Routes = [
    {
        path: 'criar', component: CriarPedido
    }
];