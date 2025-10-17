import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Matriz, MatrizService } from '../../services/matriz';



@Component({
  selector: 'app-matriz-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './matriz-list.html',
  styleUrls: ['./matriz-list.css']
})
export class MatrizListComponent implements OnInit {
  matrizes: Matriz[] = [];
  displayedColumns: string[] = ['nome', 'periodoIngresso', 'professorCoordenador', 'acoes'];

  constructor(private matrizService: MatrizService) { }

  ngOnInit(): void {
    this.carregarMatrizes();
  }

  carregarMatrizes(): void {
    this.matrizService.getMatrizes().subscribe(data => {
      this.matrizes = data;
    });
  }

  delete(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta matriz?')) {
      this.matrizService.deleteMatriz(id).subscribe(() => {
        alert('Matriz excluída com sucesso!');
        this.carregarMatrizes();
      });
    }
  }
}