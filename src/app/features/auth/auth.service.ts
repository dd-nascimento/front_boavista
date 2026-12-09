import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from './login-request';
import { LoginResponse } from './login-response';
import { API_BASE_URL } from '../../core/api.config';
import { UsuarioResponse } from './models/usuario-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    constructor(private http: HttpClient) { }

    login(dados: LoginRequest) {
        return this.http.post<LoginResponse>(
            `${API_BASE_URL}auth/login`,
            dados,
            { withCredentials:true }
        );
    }

    logout() {
        return this.http.post(
            `${API_BASE_URL}auth/logout`,
            {},
            { withCredentials: true }
        );
    }

    getCurrentUser(): Observable<UsuarioResponse> {
        return this.http.get<UsuarioResponse>(
            `${API_BASE_URL}auth/me`,
            { withCredentials: true }
        );
    }
}