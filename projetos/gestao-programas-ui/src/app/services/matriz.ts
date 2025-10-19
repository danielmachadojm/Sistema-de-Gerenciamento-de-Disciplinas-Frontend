import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { apiUrl } from '../api.config';


export interface Matriz {
  id?: number;
  nome: string;
  periodoIngresso: string;
  turno: 'Matutino' | 'Vespertino' | 'Noturno';
  campus: string; 
  habilitacao: 'Licenciatura' | 'Bacharelado' | 'Tecnólogo';
  horasAtividadesComp: number;
  horasDisciplinasObrig: number;
  horasDisciplinasExtras: number;
  horasTCC: number;
  idProfessorCoordenador: number;
  nomeProfessorCoordenador?: string;
  idsDisciplinas: number[];
}

@Injectable({
  providedIn: 'root'
})

export class MatrizService {
  private serviceApiUrl = `${apiUrl}/matrizes`;


  constructor(private http: HttpClient) { }
getMatrizes(): Observable<Matriz[]> {
    return this.http.get<Matriz[]>(this.serviceApiUrl);
  }

  getMatrizesByProfessorId(professorId: number): Observable<Matriz[]> {
    return this.http.get<Matriz[]>(`${this.serviceApiUrl}/coordenador/${professorId}`);
  }

  getMatrizById(id: number): Observable<Matriz> {
    return this.http.get<Matriz>(`${this.serviceApiUrl}/${id}`);
  }

  createMatriz(matriz: Matriz): Observable<Matriz> {
    return this.http.post<Matriz>(this.serviceApiUrl, matriz);
  }

  updateMatriz(id: number, matriz: Matriz): Observable<Matriz> {
    return this.http.put<Matriz>(`${this.serviceApiUrl}/${id}`, matriz);
  }

  deleteMatriz(id: number): Observable<any> {
    return this.http.delete(`${this.serviceApiUrl}/${id}`);
  }
}