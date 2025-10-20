import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of, throwError, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // URL ajustada para o endpoint de login real
  private apiUrl = 'http://localhost:8081/autenticacao/login';

  constructor(private http: HttpClient, private router: Router) { }

  login(credentials: {email: string, pass: string}): Observable<any> {
    // O DTO de login no back-end espera 'nomeUsuario' e 'senha'
    const loginData = {
      nomeUsuario: credentials.email,
      senha: credentials.pass
    };

    // Chamada HTTP real para o back-end
    return this.http.post<any>(this.apiUrl, loginData).pipe(
      tap(response => {
        // A API retorna "token" e "papel". Salvamos no localStorage.
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('userRole', response.papel); // O back-end retorna 'papel'

        // Se a resposta da API incluir o professorId, nós o salvamos
        if (response.professorId) {
          localStorage.setItem('professorId', response.professorId.toString());
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('professorId'); // Limpa o ID do professor também
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('authToken');
  }

  getUserRole(): string | null {
    return localStorage.getItem('userRole');
  }

  getLoggedInProfessorId(): number | null {
    const id = localStorage.getItem('professorId');
    return id ? Number(id) : null;
  }

  isAdmin(): boolean {
    return this.getUserRole() === 'ADMIN';
  }

  isProfessor(): boolean {
    return this.getUserRole() === 'PROFESSOR';
  }
}