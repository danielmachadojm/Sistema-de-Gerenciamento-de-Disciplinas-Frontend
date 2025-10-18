import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

// GARANTIA 1: A interface 'Programa' está sendo exportada.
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

// A "LICENÇA" DA FÁBRICA
@Injectable({
  providedIn: 'root'
})
// GARANTIA 2: A "PLACA NA PORTA" - A classe está sendo exportada.
export class ProgramaService {

  private mockProgramas: Programa[] = [
    {
      id: 1,
      ementa: 'Estudo de limites, derivadas e integrais de funções de uma variável.',
      objetivoGeral: 'Capacitar o aluno a utilizar as ferramentas do cálculo diferencial e integral.',
      objetivosEspecificos: '1. Compreender o conceito de limite.\n2. Dominar as técnicas de derivação.',
      conteudoProgramatico: 'Unidade 1: Limites\nUnidade 2: Derivadas',
      metodologia: 'Aulas expositivas e resolução de exercícios.',
      avaliacao: 'Duas provas parciais (P1 e P2) e uma prova final (PF).',
      bibliografiaBasica: 'GUIDORIZZI, H. L. Um Curso de Cálculo, vol. 1. LTC.',
      bibliografiaComplementar: 'STEWART, J. Cálculo, vol. 1. Cengage Learning.'
    }
  ];

  constructor() { }

  getProgramaById(id: number): Observable<Programa | undefined> {
    const programa = this.mockProgramas.find(p => p.id === id);
    return of(programa);
  }

  savePrograma(programa: Programa): Observable<Programa> {
    const index = this.mockProgramas.findIndex(p => p.id === programa.id);
    if (index > -1) {
      this.mockProgramas[index] = programa;
    } else {
      this.mockProgramas.push(programa);
    }
    return of(programa);
  }
}