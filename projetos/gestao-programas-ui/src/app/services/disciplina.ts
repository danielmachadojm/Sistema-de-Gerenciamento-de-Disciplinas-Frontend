import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiUrl } from '../api.config'; 

export interface Disciplina {
  id?: number;
  sigla: string;
  nome: string;
  cargaHoraria: number;
  tipo: 'EAD' | 'Presencial';
  classificacao: 'Teórica' | 'Prática' | 'Estágio';
}

@Injectable({
  providedIn: 'root'
})
export class DisciplinaService {
  private serviceApiUrl = `${apiUrl}/disciplinas`;

  constructor(private http: HttpClient) { }

  // Busca todas as disciplinas
  getDisciplinas(): Observable<Disciplina[]> {
    return this.http.get<Disciplina[]>(this.serviceApiUrl);
  }

  // Busca uma disciplina específica pelo seu ID
  getDisciplinaById(id: number): Observable<Disciplina> {
    return this.http.get<Disciplina>(`${this.serviceApiUrl}/${id}`);
  }

  // Busca múltiplas disciplinas por uma lista de IDs
  getDisciplinasByIds(ids: number[]): Observable<Disciplina[]> {
    // Este método constrói uma URL como: /api/disciplinas?ids=1,2,3
    // Confirme com sua colega se este é o formato esperado pela API dela.
    return this.http.get<Disciplina[]>(`${this.serviceApiUrl}?ids=${ids.join(',')}`);
  }

  // Cria uma nova disciplina
  createDisciplina(disciplina: Disciplina): Observable<Disciplina> {
    return this.http.post<Disciplina>(this.serviceApiUrl, disciplina);
  }

  // Atualiza uma disciplina existente
  updateDisciplina(id: number, disciplina: Disciplina): Observable<Disciplina> {
    return this.http.put<Disciplina>(`${this.serviceApiUrl}/${id}`, disciplina);
  }

  // Deleta uma disciplina
  deleteDisciplina(id: number): Observable<any> {
    return this.http.delete(`${this.serviceApiUrl}/${id}`);
  }
}