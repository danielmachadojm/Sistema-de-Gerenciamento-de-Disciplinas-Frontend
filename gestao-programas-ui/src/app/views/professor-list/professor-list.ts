import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Professor, ProfessorService } from '../../services/professor';

@Component({
  selector: 'app-professor-list',
  standalone: true,
  imports: [CommonModule, RouterLink], // Importa o necessário para *ngFor e routerLink
  templateUrl: './professor-list.html',
  styleUrls: ['./professor-list.css']
})
export class ProfessorListComponent implements OnInit {

  professores: Professor[] = [];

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

  inativar(id: number): void {
    // Usamos um confirm para ter certeza da ação do usuário
    if(confirm('Tem certeza que deseja inativar este professor?')) {
        this.professorService.inativarProfessor(id).subscribe(() => {
            alert('Professor inativado com sucesso!');
            this.carregarProfessores(); // Recarrega a lista para mostrar a mudança
        });
    }
  }
}