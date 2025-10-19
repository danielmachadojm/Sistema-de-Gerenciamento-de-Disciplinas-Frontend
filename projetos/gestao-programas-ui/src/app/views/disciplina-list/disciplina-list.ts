import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Disciplina, DisciplinaService } from '../../services/disciplina';

// --- CORREÇÃO PRINCIPAL: IMPORTANDO OS MÓDULOS NECESSÁRIOS ---
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-disciplina-list',
  standalone: true,
  // --- E ADICIONANDO-OS À "LISTA DE COMPRAS" (IMPORTS) DO COMPONENTE ---
  imports: [
    CommonModule, 
    RouterLink, 
    MatTableModule,   // <- Essencial para a <mat-table> e suas partes
    MatButtonModule,  // <- Essencial para os botões do Material
    MatIconModule     // <- Essencial para a <mat-icon>
  ],
  templateUrl: './disciplina-list.html',
  styleUrls: ['./disciplina-list.css']
})
export class DisciplinaListComponent implements OnInit {
  disciplinas: Disciplina[] = [];
  // Vamos garantir que as colunas aqui correspondem ao HTML
  displayedColumns: string[] = ['sigla', 'nome', 'cargaHoraria', 'tipo', 'acoes'];

  constructor(private disciplinaService: DisciplinaService) { }

  ngOnInit(): void {
    this.carregarDisciplinas();
  }

  carregarDisciplinas(): void {
    this.disciplinaService.getDisciplinas().subscribe(data => {
      this.disciplinas = data;
    });
  }

  delete(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta disciplina? A exclusão será permanente.')) {
      this.disciplinaService.deleteDisciplina(id).subscribe(() => {
        alert('Disciplina excluída com sucesso!');
        this.carregarDisciplinas();
      });
    }
  }
}