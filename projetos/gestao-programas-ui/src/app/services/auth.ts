import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of, throwError, tap } from 'rxjs';
import { apiUrl } from '../api.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authApiUrl = `${apiUrl}/autenticacao`;

  constructor(private http: HttpClient, private router: Router) { }

  login(credentials: { email: string, pass: string }): Observable<any> {
    
    return this.http.post<any>(`${this.authApiUrl}/login`, credentials).pipe(
      tap(response => {
        if (response && response.token && response.role) {
          localStorage.setItem('authToken', response.token);
          localStorage.setItem('userRole', response.role);
          if (response.role === 'PROFESSOR' && response.professorId) {
            localStorage.setItem('professorId', response.professorId.toString());
          }
        }
      })
    );
  }

    // --- CÓDIGO REAL PARA QUANDO A API ESTIVER PRONTA (DEIXE COMENTADO POR ENQUANTO) ---
    // return this.http.post<any>(this.apiUrl, credentials).pipe(
    //   tap(response => {
    //     // A API geralmente retorna um "token" e o perfil do usuário.
    //     localStorage.setItem('authToken', response.token);
    //     localStorage.setItem('userRole', response.role);
    //   })
    // );
  

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('professorId');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('authToken');
  }

  // Confirma que este método existe para ler o perfil salvo
  getUserRole(): string | null {
    return localStorage.getItem('userRole');
  }

  // Retorna o ID do professor logado, ou null se não houver
  getLoggedInProfessorId(): number | null {
    const id = localStorage.getItem('professorId');
    return id ? Number(id) : null;
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  // Retorna true se o perfil do usuário for 'ADMIN', caso contrário, false.
  isAdmin(): boolean {
    return this.getUserRole() === 'ADMIN';
  }

  // Retorna true se o perfil do usuário for 'PROFESSOR', caso contrário, false.
  isProfessor(): boolean {
    return this.getUserRole() === 'PROFESSOR';
  }

}
