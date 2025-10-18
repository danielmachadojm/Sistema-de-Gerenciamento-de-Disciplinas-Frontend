import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Professor, ProfessorService } from '../../services/professor';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
// 1. IMPORTAR O MÓDULO DO SLIDE-TOGGLE
import { MatSlideToggleModule, MatSlideToggleChange } from '@angular/material/slide-toggle';


@Component({
  selector: 'app-professor-list',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    MatTableModule, 
    MatButtonModule, 
    MatIconModule,
    MatSlideToggleModule // 2. ADICIONAR O MÓDULO AQUI
  ], 
  templateUrl: './professor-list.html',
  styleUrls: ['./professor-list.css']
})
export class ProfessorListComponent implements OnInit {

  professores: Professor[] = [];

  displayedColumns: string[] = ['numeroRegistro', 'nomeCompleto', 'escola', 'status', 'acoes'];

  // O Angular "injeta" uma instância do nosso serviço aqui
  constructor(private professorService: ProfessorService) { }

  // Este método roda automaticamente quando o componente é carregado
  ngOnInit(): void {
    this.carregarProfessores();
  }

  carregarProfessores(): void {
    this.professorService.getProfessores().subscribe(data => {
      this.professores = data;
    });
  }

  // 3. SUBSTITUÍMOS O 'inativar()' POR ESTE MÉTODO MAIS COMPLETO
  onStatusChange(professor: Professor, event: MatSlideToggleChange): void {
    const acao = event.checked ? "reativar" : "inativar";
    const confirmMessage = `Tem certeza que deseja ${acao} este professor?`;

    // Pedimos confirmação ao usuário
    if (confirm(confirmMessage)) {
      // Se confirmou, executamos a ação
      const serviceCall = event.checked 
        ? this.professorService.ativarProfessor(professor.id!) // Chama o novo método de ativar
        : this.professorService.inativarProfessor(professor.id!);
      
      serviceCall.subscribe(() => {
        alert(`Professor ${acao} com sucesso!`);
        this.carregarProfessores(); // Recarrega a lista
      });

    } else {
      // Se o usuário clicou em "Cancelar", desfazemos a mudança no botão
      event.source.toggle();
    }
  }
}