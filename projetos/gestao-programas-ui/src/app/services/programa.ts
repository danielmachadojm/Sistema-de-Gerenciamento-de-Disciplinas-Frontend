import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { apiUrl } from '../api.config';

export interface Programa {
  id: number;
  ementa: string;
  objetivoGeral: string;
  objetivosEspecificos: string;
  conteudoProgramatico: string;
  metodologia: string;
  avaliacao: string;
  bibliografiaBasica: string;
  bibliografiaComplementar: string;
}

@Injectable({
  providedIn: 'root'
})

export class ProgramaService {
private serviceApiUrl = `${apiUrl}/programas`;

  constructor(private http: HttpClient) { }

 getProgramaById(id: number): Observable<Programa> {
    return this.http.get<Programa>(`${this.serviceApiUrl}/${id}`);
  }

  savePrograma(programa: Programa): Observable<Programa> {
    // Se o programa já existe, usamos PUT para atualizar. Se não, POST.
    // O back-end pode ter uma única rota POST/PUT que lida com isso.
    return this.http.put<Programa>(`${this.serviceApiUrl}/${programa.id}`, programa);
  }
}