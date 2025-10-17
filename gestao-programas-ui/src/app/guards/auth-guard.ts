import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

// Este é o nosso "segurança" de rotas
export const authGuard: CanActivateFn = (route, state) => {
  // Pegamos uma instância do nosso serviço de autenticação e do roteador
  const authService = inject(AuthService);
  const router = inject(Router);

  // A lógica do segurança é simples:
  // 1. Pergunta ao AuthService: "O usuário tem um crachá válido (está logado)?"
  if (authService.isLoggedIn()) {
    return true; // Sim, pode passar. Acesso permitido.
  } else {
    // 2. Se não estiver logado, o segurança o expulsa para a tela de login.
    router.navigate(['/login']);
    return false; // Não, acesso bloqueado.
  }
};