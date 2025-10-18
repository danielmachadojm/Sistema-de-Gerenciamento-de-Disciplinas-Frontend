import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Matriz, MatrizService } from '../../services/matriz';
import { Disciplina, DisciplinaService } from '../../services/disciplina';

@Component({
  selector: 'app-matriz-detalhe',
  standalone: true,
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './matriz-detalhe.html',
  styleUrls: ['./matriz-detalhe.css']
})
export class MatrizDetalheComponent implements OnInit {
  matriz: Matriz | null = null;
  disciplinas: Disciplina[] = [];
  isLoading = true;
  displayedColumns: string[] = ['sigla', 'nome', 'cargaHoraria', 'acoes'];

  constructor(
    private route: ActivatedRoute,
    private matrizService: MatrizService,
    private disciplinaService: DisciplinaService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.carregarDadosDaMatriz(+id);
    }
  }

  carregarDadosDaMatriz(idMatriz: number): void {
    this.matrizService.getMatrizById(idMatriz).subscribe(matrizData => {
      this.matriz = matrizData;
      if (matrizData && matrizData.idsDisciplinas.length > 0) {
        this.disciplinaService.getDisciplinasByIds(matrizData.idsDisciplinas).subscribe(disciplinasData => {
          this.disciplinas = disciplinasData;
          this.isLoading = false;
        });
      } else {
        this.isLoading = false;
      }
    });
  }
}