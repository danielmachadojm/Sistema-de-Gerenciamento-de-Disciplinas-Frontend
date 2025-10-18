import { Routes } from '@angular/router';

import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { LoginComponent } from './views/login/login';
import { authGuard } from './guards/auth-guard';

import { ProfessorListComponent } from './views/professor-list/professor-list';
import { ProfessorFormComponent } from './views/professor-form/professor-form';
import { ProfessorHomeComponent } from './views/professor-home/professor-home';

import { DisciplinaListComponent } from './views/disciplina-list/disciplina-list';
import { DisciplinaFormComponent } from './views/disciplina-form/disciplina-form';

import { MatrizListComponent } from './views/matriz-list/matriz-list';
import { MatrizFormComponent } from './views/matriz-form/matriz-form';

import { ProgramaFormComponent } from './views/programa-form/programa-form';

export const routes: Routes = [
  // Rota pública para o login. Ela NÃO usa o layout principal.
  { path: 'login', component: LoginComponent },

  // Esta é a rota "PAI" que define a área segura do sistema.
  { 
    path: '', 
    component: MainLayoutComponent, 
    canActivate: [authGuard], // O SEGURANÇA FICA AQUI
    children: [ // Todas as rotas abaixo são "filhas" do layout e estão protegidas
      
    //Rotas admin
      { path: 'professores', component: ProfessorListComponent },
      { path: 'professores/novo', component: ProfessorFormComponent },
      { path: 'professores/editar/:id', component: ProfessorFormComponent },
      
      // Rotas de disciplina
      { path: 'disciplinas', component: DisciplinaListComponent },
      { path: 'disciplinas/novo', component: DisciplinaFormComponent },
      { path: 'disciplinas/editar/:id', component: DisciplinaFormComponent },

      //Rotas de Matriz
      { path: 'matrizes', component: MatrizListComponent },
      { path: 'matrizes/novo', component: MatrizFormComponent },
      { path: 'matrizes/editar/:id', component: MatrizFormComponent },

      //rota do professor
      { path: 'home-professor', component: ProfessorHomeComponent },

      { path: 'programa/gerenciar/:id', component: ProgramaFormComponent },

      // Se o usuário logado chegar em uma rota vazia, redireciona para professores.
      { path: '', redirectTo: 'professores', pathMatch: 'full' },
    ]
  },

  // Rota coringa. Se o usuário digitar qualquer URL que não exista, é enviado para o login.
  { path: '**', redirectTo: 'login' }
];