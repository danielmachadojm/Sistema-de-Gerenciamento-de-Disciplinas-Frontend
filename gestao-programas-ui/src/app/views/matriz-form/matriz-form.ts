import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

import { Matriz, MatrizService } from '../../services/matriz';
import { Professor, ProfessorService } from '../../services/professor';
import { Disciplina, DisciplinaService } from '../../services/disciplina';

@Component({
  selector: 'app-matriz-form',
  standalone: true,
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
  templateUrl: './matriz-form.html',
  styleUrls: ['./matriz-form.css']
})
export class MatrizFormComponent implements OnInit {
  matrizForm: FormGroup;
  isEditMode = false;
  matrizId: number | null = null;
  professores: Professor[] = [];
  disciplinas: Disciplina[] = [];
  turnos: string[] = ['MATUTINO', 'VESPERTINO', 'NOTURNO'];
  habilitacoes: string[] = ['LICENCIATURA', 'BACHARELADO', 'TECNOLOGO'];
  campusOpcoes: string[] = ['PITUAÇU', 'CAMAÇARI'];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private matrizService: MatrizService,
    private professorService: ProfessorService,
    private disciplinaService: DisciplinaService
  ) {
    // INICIALIZAÇÃO DO FORMULÁRIO
    this.matrizForm = this.fb.group({
      nome: ['', Validators.required],
      periodoIngresso: ['', [Validators.required, Validators.pattern('^[\\d.]+$')]],
      turno: ['', Validators.required],
      campus: ['', Validators.required],
      habilitacao: ['', Validators.required],
      horasAtividadesComp: ['', [Validators.required, Validators.min(0)]],
      horasDisciplinasObrig: ['', [Validators.required, Validators.min(0)]],
      horasDisciplinasExtras: ['', [Validators.required, Validators.min(0)]],
      horasTCC: ['', [Validators.required, Validators.min(0)]],
      idProfessorCoordenador: ['', Validators.required],
      idsDisciplinas: [[], Validators.required]
    });
  }


  ngOnInit(): void {
    this.carregarDadosDeApoio();
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.matrizId = +params['id'];

        this.matrizService.getMatrizById(this.matrizId).subscribe((data: Matriz) => {
          // Preenche todos os campos que têm nomes correspondentes
          this.matrizForm.patchValue(data);

          // Se os dados e o professor coordenador existirem...
          // Se os dados e o professor coordenador existirem...
          if (data && data.professorCoordenador) {
            // Primeiro, pegamos o controle do formulário
            const professorControl = this.matrizForm.get('idProfessorCoordenador');

            // AGORA, VERIFICAMOS SE O CONTROLE FOI ENCONTRADO
            if (professorControl) {
              // Apenas se o controle existir, definimos o seu valor
              professorControl.setValue(data.professorCoordenador.id);
            }
          }
        });
      }
    });
  }

  carregarDadosDeApoio(): void {
    this.professorService.getProfessores().subscribe(data => {
      this.professores = data;
    });
    this.disciplinaService.getDisciplinas().subscribe(data => {
      this.disciplinas = data;
    });
  }


  onSubmit(): void {
    if (this.matrizForm.invalid) {
      return;
    }

    const dadosParaSalvar = { ...this.matrizForm.value };

    const professorSelecionado = this.professores.find(
      prof => prof.id === Number(dadosParaSalvar.idProfessorCoordenador)
    );

    if (professorSelecionado) {
      dadosParaSalvar.nomeProfessorCoordenador = professorSelecionado.nomeCompleto;
    }

    const action = this.isEditMode
      ? this.matrizService.updateMatriz(this.matrizId!, dadosParaSalvar)
      : this.matrizService.createMatriz(dadosParaSalvar);

    action.subscribe(() => {
      alert(`Matriz ${this.isEditMode ? 'atualizada' : 'criada'} com sucesso!`);
      this.router.navigate(['/matrizes']);
    });
  }
}