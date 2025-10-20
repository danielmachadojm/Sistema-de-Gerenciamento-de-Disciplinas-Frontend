import { Component, OnInit } from '@angular/core'; // Adicionado OnInit
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { AuthService } from '../../../services/auth';
import { ProfessorService } from '../../../services/professor'; // Importado ProfessorService

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatDividerModule],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css']
})
export class NavComponent implements OnInit { // Implementado OnInit

  userName: string = ''; // Propriedade para guardar o nome do usuário

  constructor(
    public authService: AuthService,
    private professorService: ProfessorService // Injetado ProfessorService
  ) {}

  ngOnInit(): void {
    if (this.authService.isAdmin()) {
      this.userName = 'Administrador';
    } else if (this.authService.isProfessor()) {
      const professorId = this.authService.getLoggedInProfessorId();
      if (professorId) {
        // Busca os detalhes do professor para obter o nome completo
        this.professorService.getProfessorById(professorId).subscribe(professor => {
          // O nome do professor é nomeCompleto no back-end
          this.userName = professor.nomeCompleto;
        });
      }
    }
  }

  logout(): void {
    // Adicionando a confirmação que você pediu anteriormente
    if (confirm('Tem certeza que deseja sair do sistema?')) {
      this.authService.logout();
    }
  }
}