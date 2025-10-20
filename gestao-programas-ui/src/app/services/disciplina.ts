import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface Disciplina {
  id?: number;
  sigla: string;
  nome: string;
  cargaHoraria: number;
  tipo: 'EAD' | 'PRESENCIAL';
  classificacao: 'TEORICA' | 'PRATICA' | 'ESTAGIO';
}

@Injectable({
  providedIn: 'root'
})
export class DisciplinaService {
  private apiUrl = 'http://localhost:8081/disciplinas';

  constructor(private http: HttpClient) { }

  getDisciplinas(): Observable<Disciplina[]> {
    return this.http.get<Disciplina[]>(this.apiUrl);
  }

  getDisciplinaById(id: number): Observable<Disciplina> {
    return this.http.get<Disciplina>(`${this.apiUrl}/${id}`);
  }

  createDisciplina(disciplina: Disciplina): Observable<Disciplina> {
    return this.http.post<Disciplina>(this.apiUrl, disciplina);
  }

  updateDisciplina(id: number, disciplina: Disciplina): Observable<Disciplina> {
    return this.http.put<Disciplina>(`${this.apiUrl}/${id}`, disciplina);
  }

  deleteDisciplina(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // <<< MÉTODO CORRIGIDO >>>
  // Busca várias disciplinas por uma lista de IDs
  getDisciplinasByIds(ids: number[]): Observable<Disciplina[]> {
    if (!ids || ids.length === 0) {
      return of([]); // Retorna um array vazio se não houver IDs
    }
    // Chama o novo endpoint no back-end
    return this.http.post<Disciplina[]>(`${this.apiUrl}/by-ids`, ids);
  }
}