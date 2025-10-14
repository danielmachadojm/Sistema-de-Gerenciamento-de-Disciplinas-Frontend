import { Routes } from '@angular/router';
import { ProfessorListComponent } from './views/professor-list/professor-list';
import { ProfessorFormComponent } from './views/professor-form/professor-form';

export const routes: Routes = [
    // Rota para listar os professores
    { path: 'professores', component: ProfessorListComponent },

    // Rota para o formulário de criação de professor
    { path: 'professores/novo', component: ProfessorFormComponent },

    // Rota para editar um professor existente (o :id é um parâmetro que pegaremos da URL)
    { path: 'professores/editar/:id', component: ProfessorFormComponent }
];