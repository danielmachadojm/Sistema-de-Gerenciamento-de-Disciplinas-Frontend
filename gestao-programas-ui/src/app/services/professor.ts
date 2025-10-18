import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // 'of' é para simular uma resposta da API

export interface Professor {
  id?: number;
  numeroRegistro: string;
  nomeCompleto: string;
  escola: string;
  ativo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProfessorService {
  // A URL base da API. Devs back-end devem passar isso.
  // Exemplo: 'http://localhost:8080/api/professores'
  private apiUrl = 'URL_DA_SUA_API/professores';

  // Mock (dados falsos) para testar enquanto a API não está pronta
  private mockProfessores: Professor[] = [
    { id: 1, numeroRegistro: 'REG123', nomeCompleto: 'Carlos Santana', escola: 'Escola de TI', ativo: true },
    { id: 2, numeroRegistro: 'REG456', nomeCompleto: 'Ana Maria Braga', escola: 'Escola de Saúde', ativo: false },
    { id: 3, numeroRegistro: 'REG789', nomeCompleto: 'Silvio Santos', escola: 'Escola de Comunicação', ativo: true }
  ];

  constructor(private http: HttpClient) { }

  // Buscar todos os professores
  getProfessores(): Observable<Professor[]> {
    // return this.http.get<Professor[]>(this.apiUrl); // <- CÓDIGO REAL PARA USAR DEPOIS
    return of(this.mockProfessores); // <- Usando dados falsos por enquanto(mock)
  }

  // Buscar um professor por ID
  getProfessorById(id: number): Observable<Professor> {
    // return this.http.get<Professor>(`${this.apiUrl}/${id}`); // <- CÓDIGO REAL
    const professor = this.mockProfessores.find(p => p.id === id)!;
    return of(professor);
  }

  // Criar um novo professor
  createProfessor(professor: Professor): Observable<Professor> {
    // return this.http.post<Professor>(this.apiUrl, professor); // <- CÓDIGO REAL
    const newId = Math.max(...this.mockProfessores.map(p => p.id!)) + 1;
    const newProfessor = { ...professor, id: newId };
    this.mockProfessores.push(newProfessor);
    return of(newProfessor);
  }

  // Atualizar um professor
  updateProfessor(id: number, professor: Professor): Observable<Professor> {
    // return this.http.put<Professor>(`${this.apiUrl}/${id}`, professor); // <- CÓDIGO REAL
    const index = this.mockProfessores.findIndex(p => p.id === id);
    if (index > -1) {
      this.mockProfessores[index] = { ...professor, id };
    }
    return of(this.mockProfessores[index]);
  }

   // Inativar um professor
   inativarProfessor(id: number): Observable<any> {
    // return this.http.patch(`${this.apiUrl}/${id}/inativar`, {}); // <- CÓDIGO REAL
    const professor = this.mockProfessores.find(p => p.id === id);
    if (professor) {
      professor.ativo = false;
    }
    return of({});
   }

   // <<< NOVO MÉTODO ADICIONADO AQUI >>>
   // Ativar um professor
   ativarProfessor(id: number): Observable<any> {
    // return this.http.patch(`${this.apiUrl}/${id}/ativar`, {}); // <- CÓIGO REAL
    const professor = this.mockProfessores.find(p => p.id === id);
    if (professor) {
      professor.ativo = true;
    }
    return of({});
   }
}