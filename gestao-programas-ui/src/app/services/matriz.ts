import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

// A Interface ("molde" da Matriz)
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
  private apiUrl = 'URL_DA_SUA_API/matrizes';

  private mockMatrizes: Matriz[] = [
    { 
      id: 1, 
      nome: 'Matriz 2025.1 do curso de ADS', 
      periodoIngresso: '2025.1',
      turno: 'Noturno',
      campus: 'Pituaçu',
      habilitacao: 'Bacharelado',
      horasAtividadesComp: 100,
      horasDisciplinasObrig: 2000,
      horasDisciplinasExtras: 200,
      horasTCC: 120,
      idProfessorCoordenador: 1,
      nomeProfessorCoordenador: 'Carlos Santana',
      idsDisciplinas: [1, 2]
    }
  ];

  constructor(private http: HttpClient) { }

  getMatrizes(): Observable<Matriz[]> { return of(this.mockMatrizes); }
  getMatrizById(id: number): Observable<Matriz> { const matriz = this.mockMatrizes.find(m => m.id === id)!; return of(matriz); }
  createMatriz(matriz: Matriz): Observable<Matriz> { const newId = Math.max(0, ...this.mockMatrizes.map(m => m.id!)) + 1; const newMatriz = { ...matriz, id: newId }; this.mockMatrizes.push(newMatriz); return of(newMatriz); }
  updateMatriz(id: number, matriz: Matriz): Observable<Matriz> { const index = this.mockMatrizes.findIndex(m => m.id === id); if (index > -1) { this.mockMatrizes[index] = { ...matriz, id }; } return of(this.mockMatrizes[index]); }
  deleteMatriz(id: number): Observable<any> { this.mockMatrizes = this.mockMatrizes.filter(m => m.id !== id); return of({}); }

   
  getMatrizesByProfessorId(professorId: number): Observable<Matriz[]> {
    // Seria uma chamada de API: 
    // return this.http.get<Matriz[]>(`${this.apiUrl}?coordenadorId=${professorId}`);

    // Na nossa simulação, usamos o método 'filter' do JavaScript
    const matrizesDoProfessor = this.mockMatrizes.filter(
      matriz => matriz.idProfessorCoordenador === professorId
    );
    return of(matrizesDoProfessor);
  }

}