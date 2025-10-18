import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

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
  private apiUrl = 'URL_DA_SUA_API/disciplinas';

  // Dados falsos para teste
  private mockDisciplinas: Disciplina[] = [
    { id: 1, sigla: 'CALC1', nome: 'Cálculo I', cargaHoraria: 90, tipo: 'Presencial', classificacao: 'Teórica' },
    { id: 2, sigla: 'ALG1', nome: 'Algoritmos e Estrutura de Dados', cargaHoraria: 120, tipo: 'Presencial', classificacao: 'Prática' },
    { id: 3, sigla: 'BD1', nome: 'Banco de Dados I', cargaHoraria: 90, tipo: 'EAD', classificacao: 'Teórica' }
  ];

  constructor(private http: HttpClient) { }

  getDisciplinas(): Observable<Disciplina[]> {
    // return this.http.get<Disciplina[]>(this.apiUrl); // <- CÓDIGO REAL
    return of(this.mockDisciplinas);
  }

  getDisciplinaById(id: number): Observable<Disciplina> {
    // return this.http.get<Disciplina>(`${this.apiUrl}/${id}`); // <- CÓDIGO REAL
    const disciplina = this.mockDisciplinas.find(d => d.id === id)!;
    return of(disciplina);
  }

  createDisciplina(disciplina: Disciplina): Observable<Disciplina> {
    // return this.http.post<Disciplina>(this.apiUrl, disciplina); // <- CÓDIGO REAL
    const newId = Math.max(0, ...this.mockDisciplinas.map(d => d.id!)) + 1;
    const newDisciplina = { ...disciplina, id: newId };
    this.mockDisciplinas.push(newDisciplina);
    return of(newDisciplina);
  }

  updateDisciplina(id: number, disciplina: Disciplina): Observable<Disciplina> {
    // return this.http.put<Disciplina>(`${this.apiUrl}/${id}`, disciplina); // <- CÓDIGO REAL
    const index = this.mockDisciplinas.findIndex(d => d.id === id);
    if (index > -1) {
      this.mockDisciplinas[index] = { ...disciplina, id };
    }
    return of(this.mockDisciplinas[index]);
  }

  deleteDisciplina(id: number): Observable<any> {
    // return this.http.delete(`${this.apiUrl}/${id}`); // <- CÓDIGO REAL
    this.mockDisciplinas = this.mockDisciplinas.filter(d => d.id !== id);
    return of({});
  }

  //BUSCAR VÁRIAS DISCIPLINAS
  getDisciplinasByIds(ids: number[]): Observable<Disciplina[]> {
    // Na nossa simulação, usamos 'filter' e 'includes' para encontrar
    // todas as disciplinas cujo ID está na lista de IDs fornecida.
    const disciplinasFiltradas = this.mockDisciplinas.filter(
      disciplina => ids.includes(disciplina.id!)
    );
    return of(disciplinasFiltradas);
  }
}