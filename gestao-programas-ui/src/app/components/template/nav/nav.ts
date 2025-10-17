import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router'; // Import para usar o routerLink no HTML

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-nav',
  standalone: true,
 imports: [CommonModule, RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatDividerModule],
  templateUrl: './nav.html', // Nome do arquivo corrigido
  styleUrls: ['./nav.css']   // Nome do arquivo corrigido
})
export class NavComponent {

  constructor(public authService: AuthService) {}

  // Este método simplesmente chama o método de logout do nosso serviço
  logout(): void {
    this.authService.logout();
  }

}