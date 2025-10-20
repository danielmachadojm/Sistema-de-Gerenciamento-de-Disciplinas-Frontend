import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Professor } from './professor'; // <<--- 1. IMPORT ADICIONADO

// A Interface ("molde" da Matriz)
export interface Matriz {
  id?: number;
  nome: string;
  periodoIngresso: string;
  turno: 'MATUTINO' | 'VESPERTINO' | 'NOTURNO';
  campus: 'PITUAÇU' | 'CAMAÇARI';
  habilitacao: 'LICENCIATURA' | 'BACHARELADO' | 'TECNOLOGO';
  horasAtividadesComp: number;
  horasDisciplinasObrig: number;
  horasDisciplinasExtras: number;
  horasTCC: number;
  idProfessorCoordenador: number;
  nomeProfessorCoordenador?: string;
  idsDisciplinas: number[];
  professorCoordenador?: Professor; // <<--- 2. PROPRIEDADE ADICIONADA
}

@Injectable({
  providedIn: 'root'
})

export class MatrizService {
  private apiUrl = 'http://localhost:8081/matrizes';

  constructor(private http: HttpClient) { }

  getMatrizes(): Observable<Matriz[]> {
    return this.http.get<Matriz[]>(this.apiUrl);
  }

  getMatrizById(id: number): Observable<Matriz> {
    return this.http.get<Matriz>(`${this.apiUrl}/${id}`);
  }

  createMatriz(matriz: Matriz): Observable<Matriz> {
    return this.http.post<Matriz>(this.apiUrl, matriz);
  }

  updateMatriz(id: number, matriz: Matriz): Observable<Matriz> {
    return this.http.put<Matriz>(`${this.apiUrl}/${id}`, matriz);
  }

  deleteMatriz(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getMatrizesByProfessorId(professorId: number): Observable<Matriz[]> {
  return this.http.get<Matriz[]>(`${this.apiUrl}/professor/${professorId}`);
}
}