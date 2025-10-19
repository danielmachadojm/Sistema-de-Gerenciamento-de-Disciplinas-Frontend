import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { AuthService } from '../../services/auth';
import { Matriz, MatrizService } from '../../services/matriz';

@Component({
  selector: 'app-professor-home',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    MatTableModule, 
    MatButtonModule, 
    MatIconModule
  ],
  templateUrl: './professor-home.html',
  styleUrls: ['./professor-home.css']
})
export class ProfessorHomeComponent implements OnInit {
  minhasMatrizes: Matriz[] = [];
  displayedColumns: string[] = ['nomeMatriz', 'periodoIngresso', 'turno', 'acoes'];

  constructor(
    private authService: AuthService,
    private matrizService: MatrizService
  ) { }

  ngOnInit(): void {
    this.carregarDadosDoProfessor();
  }

  carregarDadosDoProfessor(): void {
    const professorId = this.authService.getLoggedInProfessorId();

    if (professorId) {
      this.matrizService.getMatrizesByProfessorId(professorId).subscribe(data => {
        this.minhasMatrizes = data;
      });
    }
  }
}