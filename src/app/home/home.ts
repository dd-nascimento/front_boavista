import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';
import { AuthService } from '../features/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.http.get(`${API_BASE_URL}api/pedidos`, {
      withCredentials: true
    }).subscribe({
      next: (resposta) => {
        console.log('Pedidos:', resposta);
      },
      error: (erro) => {
        console.error('Erro ao consultar pedidos:', erro);
      }
    });
  }

  logout() {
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
