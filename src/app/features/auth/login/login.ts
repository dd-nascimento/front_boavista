import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialog, MatDialogModule  } from '@angular/material/dialog';
import { AlertDialog } from '../../../shared/components/alert-dialog/alert-dialog';

@Component({
  imports: [
    FormsModule,
    MatButtonModule, 
    MatFormFieldModule, 
    MatInputModule,
    MatDialogModule
  ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
email: any;
password: any;
  constructor(
    private authService: AuthService,
    private router: Router,
    private dialog: MatDialog
  ) {}

  loginBV(){
    const dados = {
      email: this.email,
      password: this.password
    };

    this.authService.login(dados).subscribe({
      next: (resposta) => {
        console.log('Login realizado!');
        console.log(resposta);

        this.router.navigate(['/home']);
      },
      error: (erro: HttpErrorResponse) => {
        console.error('Erro no login:', erro);

        if (erro.status === 401) {
          this.dialog.open(AlertDialog, {
            width: '400px',
            disableClose: true,
            data: {
              title: 'ATENÇÃO!',
              message: erro.error?.error || 'Usuário ou senha inválido!'
            }
          });
        }
      }
    });
  }
}
