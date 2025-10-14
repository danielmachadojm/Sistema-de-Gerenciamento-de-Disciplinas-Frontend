import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html', // Nome do arquivo corrigido
  styleUrls: ['./header.css']   // Nome do arquivo corrigido
})
export class HeaderComponent {
  // O conteúdo da classe pode ficar vazio por enquanto

}
