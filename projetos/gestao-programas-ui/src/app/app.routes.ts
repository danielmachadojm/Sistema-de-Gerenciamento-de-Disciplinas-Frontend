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
import { MatrizDetalheComponent } from './views/matriz-detalhe/matriz-detalhe';
import { ProgramaFormComponent } from './views/programa-form/programa-form';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      // Admin
      { path: 'professores', component: ProfessorListComponent },
      { path: 'professores/novo', component: ProfessorFormComponent },
      { path: 'professores/editar/:id', component: ProfessorFormComponent },
      { path: 'disciplinas', component: DisciplinaListComponent },
      { path: 'disciplinas/novo', component: DisciplinaFormComponent },
      { path: 'disciplinas/editar/:id', component: DisciplinaFormComponent },
      { path: 'matrizes', component: MatrizListComponent },
      { path: 'matrizes/novo', component: MatrizFormComponent },
      { path: 'matrizes/editar/:id', component: MatrizFormComponent },
      // Professor
      { path: 'home-professor', component: ProfessorHomeComponent },
      { path: 'matriz/detalhe/:id', component: MatrizDetalheComponent },
      { path: 'matriz/:matrizId/disciplina/:disciplinaId/programa', component: ProgramaFormComponent },

      { path: '', redirectTo: 'professores', pathMatch: 'full' },
    ]
  },
  { path: '**', redirectTo: 'login' }
];