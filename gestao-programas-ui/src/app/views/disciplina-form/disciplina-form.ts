// src/app/views/disciplina-form/disciplina-form.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necessário para *ngFor
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'; // Necessário para formGroup
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

// Módulos do Angular Material para a estilização do formulário
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select'; // Necessário para <mat-select>

// O serviço que fornece os dados
import { DisciplinaService } from '../../services/disciplina';

@Component({
  selector: 'app-disciplina-form',
  standalone: true,
  // A "LISTA DE COMPRAS": Todos os módulos que o template precisa estão aqui
  imports: [ 
    CommonModule, 
    ReactiveFormsModule, 
    RouterLink, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    MatSelectModule 
  ],
  templateUrl: './disciplina-form.html',
  styleUrls: ['./disciplina-form.css']
})
export class DisciplinaFormComponent implements OnInit {
  // AS VARIÁVEIS: Declaramos as propriedades que o template vai usar
  disciplinaForm: FormGroup;
  isEditMode = false;
  disciplinaId: number | null = null;

  // Opções para os nossos selects
  tipos: string[] = ['EAD', 'PRESENCIAL'];
  classificacoes: string[] = ['TEORICA', 'PRATICA', 'ESTAGIO'];

  constructor(
    private fb: FormBuilder,
    private disciplinaService: DisciplinaService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // INICIALIZAÇÃO DO FORMULÁRIO: Criamos o formulário e seus campos
    this.disciplinaForm = this.fb.group({
      sigla: ['', Validators.required],
      nome: ['', Validators.required],
      cargaHoraria: ['', [Validators.required, Validators.min(1)]],
      tipo: ['', Validators.required],
      classificacao: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.disciplinaId = +params['id'];
        this.disciplinaService.getDisciplinaById(this.disciplinaId).subscribe(data => {
          this.disciplinaForm.patchValue(data);
        });
      }
    });
  }

  onSubmit(): void {
    if (this.disciplinaForm.invalid) {
      return;
    }

    const action = this.isEditMode 
      ? this.disciplinaService.updateDisciplina(this.disciplinaId!, this.disciplinaForm.value)
      : this.disciplinaService.createDisciplina(this.disciplinaForm.value);

    action.subscribe(() => {
      alert(`Disciplina ${this.isEditMode ? 'atualizada' : 'criada'} com sucesso!`);
      this.router.navigate(['/disciplinas']);
    });
  }
}