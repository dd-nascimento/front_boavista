import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../features/auth/auth.service';
import { UsuarioResponse } from '../../../features/auth/models/usuario-response';

import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-navbar',
  imports: [
    MatMenuModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule,
    RouterLink
],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {

  usuario = signal<UsuarioResponse | null>(null);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe({
      next: (usuario) => {
        console.log('Usuário retornado pela API:', usuario);
          this.usuario.set(usuario);
      },
      error: (erro) => {
        console.error('Erro ao consultar usuário:', erro);
      }
    });
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        console.log('Logout realizado com sucesso!');
        this.router.navigate(['/login']);
      },
      error: (erro) => {
        console.error('Erro ao realizar logout:', erro);
      }
    });
  }
}