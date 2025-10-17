import { Routes } from '@angular/router';

import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { LoginComponent } from './views/login/login';
import { authGuard } from './guards/auth-guard';

import { ProfessorListComponent } from './views/professor-list/professor-list';
import { ProfessorFormComponent } from './views/professor-form/professor-form';
import { ProfessorHomeComponent } from './views/professor-home/professor-home';

export const routes: Routes = [
  // Rota pública para o login. Ela NÃO usa o layout principal.
  { path: 'login', component: LoginComponent },

  // Esta é a rota "PAI" que define a área segura do sistema.
  { 
    path: '', // Corresponde à raiz do site após o login
    component: MainLayoutComponent, // Usa nosso layout com menu lateral
    canActivate: [authGuard], // O SEGURANÇA FICA AQUI, no portão principal!
    children: [ // Todas as rotas abaixo são "filhas" do layout e estão protegidas
      { path: 'professores', component: ProfessorListComponent },
      { path: 'professores/novo', component: ProfessorFormComponent },
      { path: 'professores/editar/:id', component: ProfessorFormComponent },
      { path: 'home-professor', component: ProfessorHomeComponent },

      // Se o usuário logado chegar em uma rota vazia, redireciona para professores.
      { path: '', redirectTo: 'professores', pathMatch: 'full' },
    ]
  },

  // Rota coringa. Se o usuário digitar qualquer URL que não exista, é enviado para o login.
  { path: '**', redirectTo: 'login' }
];