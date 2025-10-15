import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // Import para usar o routerLink no HTML

import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, MatListModule], // Adicione RouterLink aqui
  templateUrl: './nav.html', // Nome do arquivo corrigido
  styleUrls: ['./nav.css']   // Nome do arquivo corrigido
})
export class NavComponent {
  // O conteúdo da classe pode ficar vazio por enquanto
}