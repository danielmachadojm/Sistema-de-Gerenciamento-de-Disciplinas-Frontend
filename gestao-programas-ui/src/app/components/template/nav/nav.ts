import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router'; 

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-nav',
  standalone: true,
 imports: [CommonModule, RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatDividerModule],
  templateUrl: './nav.html', 
  styleUrls: ['./nav.css']  
})
export class NavComponent {

  constructor(public authService: AuthService) {}

  // Chama o método de logout do nosso serviço
  logout(): void {
    if (confirm('Tem certeza que deseja sair?'))
      this.authService.logout();
  }

}