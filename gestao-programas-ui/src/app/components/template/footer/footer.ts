import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html', // Nome do arquivo corrigido
  styleUrls: ['./footer.css']   // Nome do arquivo corrigido
})
export class FooterComponent {
  // O conteúdo da classe pode ficar vazio por enquanto
}