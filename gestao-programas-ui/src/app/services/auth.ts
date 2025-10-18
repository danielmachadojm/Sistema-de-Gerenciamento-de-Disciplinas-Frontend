import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of, throwError, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'URL_DA_SUA_API/login';

  constructor(private http: HttpClient, private router: Router) { }

  login(credentials: {email: string, pass: string}): Observable<any> {
    // SIMULAÇÃO: senha 'admin' -> perfil ADMIN, senha 'prof' -> perfil PROFESSOR
    if (credentials.pass === 'admin' || credentials.pass === 'prof') {
      const role = credentials.pass === 'admin' ? 'ADMIN' : 'PROFESSOR';
      const fakeToken = `meu-token-falso-para-${role}`;

      // Confirma que estamos salvando o token E o perfil
      localStorage.setItem('authToken', fakeToken);
      localStorage.setItem('userRole', role);

      // Se for um professor, simulamos que é o professor com ID = 1
      if (role === 'PROFESSOR') {
        localStorage.setItem('professorId', '1'); 
      }

      return of({ token: fakeToken, role: role });
    } else {
      return throwError(() => new Error('Credenciais inválidas'));
    }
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

  // Retorna true se o perfil do usuário for 'ADMIN', caso contrário, false.
  isAdmin(): boolean {
    return this.getUserRole() === 'ADMIN';
  }

  // Retorna true se o perfil do usuário for 'PROFESSOR', caso contrário, false.
  isProfessor(): boolean {
    return this.getUserRole() === 'PROFESSOR';
  }

}
