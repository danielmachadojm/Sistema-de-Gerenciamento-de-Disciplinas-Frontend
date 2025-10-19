import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // 'of' é para simular uma resposta da API
import { apiUrl } from '../api.config';

export interface Professor {
  id?: number;
  numeroRegistro: string;
  nomeCompleto: string;
  escola: string;
  ativo: boolean;
  status: 'ATIVO' | 'INATIVO';
}

@Injectable({
  providedIn: 'root'
})
export class ProfessorService {
 
  private serviceApiUrl = `${apiUrl}/professores`;

  constructor(private http: HttpClient) { }

getProfessores(): Observable<Professor[]> {
    return this.http.get<Professor[]>(this.serviceApiUrl);
  }

  getProfessorById(id: number): Observable<Professor> {
    return this.http.get<Professor>(`${this.serviceApiUrl}/${id}`);
  }

  createProfessor(professor: Professor): Observable<Professor> {
    return this.http.post<Professor>(this.serviceApiUrl, professor);
  }

  updateProfessor(id: number, professor: Professor): Observable<Professor> {
    return this.http.put<Professor>(`${this.serviceApiUrl}/${id}`, professor);
  }

  inativarProfessor(id: number): Observable<any> {
    // Confirme o endpoint e o método (POST, PATCH, etc.) com sua colega
    return this.http.patch(`${this.serviceApiUrl}/${id}/inativar`, {});
  }

  
   // Ativar um professor
   ativarProfessor(id: number): Observable<any> {
    return this.http.patch(`${this.serviceApiUrl}${id}/ativar`, {}); 
   }
}