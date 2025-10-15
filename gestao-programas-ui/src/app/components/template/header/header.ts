import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatToolbarModule],
  templateUrl: './header.html', // Nome do arquivo corrigido
  styleUrls: ['./header.css']   // Nome do arquivo corrigido
})
export class HeaderComponent {
  // O conteúdo da classe pode ficar vazio por enquanto

}
