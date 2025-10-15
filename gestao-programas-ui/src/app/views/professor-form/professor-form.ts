import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProfessorService } from '../../services/professor';

@Component({
  selector: 'app-professor-form',
  standalone: true,
  // Importamos ReactiveFormsModule para trabalhar com formulários
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './professor-form.html',
  styleUrl: './professor-form.css'
})
export class ProfessorFormComponent  implements OnInit {

  professorForm: FormGroup;
  isEditMode = false;
  professorId: number | null = null;

  constructor(
    private fb: FormBuilder, // Ferramenta para criar formulários
    private professorService: ProfessorService,
    private router: Router, // Para navegar de forma programada
    private route: ActivatedRoute // Para ler parâmetros da URL
  ) {
    this.professorForm = this.fb.group({
      // Definimos os campos do formulário e suas validações
      numeroRegistro: ['', Validators.required],
      nomeCompleto: ['', Validators.required],
      escola: ['', Validators.required],
      ativo: [true]
    });
  }

  ngOnInit(): void {
    // Vemos se a URL tem um 'id' (indicando edição)
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.professorId = +params['id']; // O '+' converte a string 'id' para número
        // Se for edição, buscamos os dados do professor e preenchemos o formulário
        this.professorService.getProfessorById(this.professorId).subscribe(data => {
          this.professorForm.patchValue(data);
        });
      }
    });
  }

  onSubmit(): void {
    // Se o formulário tiver erros de validação, não faz nada
    if (this.professorForm.invalid) {
      return;
    }

    // Se estivermos editando, chamamos o método de update
    if (this.isEditMode) {
      this.professorService.updateProfessor(this.professorId!, this.professorForm.value).subscribe(() => {
        alert('Professor atualizado com sucesso!');
        this.router.navigate(['/professores']); // Volta para a lista
      });
    } else {
      // Senão, chamamos o método de criação
      this.professorService.createProfessor(this.professorForm.value).subscribe(() => {
        alert('Professor criado com sucesso!');
        this.router.navigate(['/professores']); // Volta para a lista
      });
    }
  }
}