import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

// Imports dos componentes do Angular Material que vamos usar
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  // Adicionamos todos os módulos necessários para o formulário e estilo
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      pass: ['', [Validators.required]]
    });
  }

 onSubmit(): void {
    if (this.loginForm.invalid) { return; }
    this.errorMessage = null;

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        const role = this.authService.getUserRole();
        console.log('Perfil do usuário logado:', role);

        if (role === 'ADMIN') {
          console.log('Navegando para /professores...');
          this.router.navigate(['/professores']);
        } else if (role === 'PROFESSOR') {
          // ESTE BLOCO DEVE SER EXECUTADO
          console.log('Navegando para /home-professor...');
          this.router.navigate(['/home-professor']);
        } else {
          console.error('Perfil não reconhecido! Fazendo logout forçado.');
          this.authService.logout();
        }
      },
      error: (err) => {
        this.errorMessage = 'Usuário ou senha inválidos. Tente novamente.';
      }
    });
}
}