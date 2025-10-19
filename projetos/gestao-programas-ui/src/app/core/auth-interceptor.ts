import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Pega o serviço de autenticação para ter acesso ao token
  const authService = inject(AuthService);
  const authToken = authService.getToken();

  // Verifica se temos um token salvo
  if (authToken) {
    // Se tivermos, clona a requisição que está saindo...
    const authReq = req.clone({
      // ...e adiciona um novo cabeçalho (Header) nela chamado 'Authorization'
      // O valor é "Bearer " seguido do token. Este é o padrão de mercado.
      headers: req.headers.set('Authorization', `Bearer ${authToken}`)
    });
    // Envia a requisição modificada (com o token) para o back-end
    return next(authReq);
  }

  // Se não houver token (ex: na tela de login), apenas envia a requisição original
  return next(req);
};