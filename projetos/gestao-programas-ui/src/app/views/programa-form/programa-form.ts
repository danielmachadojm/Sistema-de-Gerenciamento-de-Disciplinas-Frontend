import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Programa, ProgramaService } from '../../services/programa';
import { Disciplina, DisciplinaService } from '../../services/disciplina';
import { Matriz, MatrizService } from '../../services/matriz';
import { PdfService } from '../../services/pdf';

@Component({
  selector: 'app-programa-form',
  standalone: true,
  imports: [
    CommonModule, RouterLink, ReactiveFormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatProgressSpinnerModule
  ],
  templateUrl: './programa-form.html',
  styleUrls: ['./programa-form.css']
})
export class ProgramaFormComponent implements OnInit {
  programaForm: FormGroup;
  matriz: Matriz | null = null;
  disciplina: Disciplina | null = null;
  matrizId: number | null = null;
  disciplinaId: number | null = null;
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private matrizService: MatrizService,
    private programaService: ProgramaService,
    private disciplinaService: DisciplinaService,
    private pdfService: PdfService
  ) {
    this.programaForm = this.fb.group({
      ementa: [''], objetivoGeral: [''], objetivosEspecificos: [''],
      conteudoProgramatico: [''], metodologia: [''], avaliacao: [''],
      bibliografiaBasica: [''], bibliografiaComplementar: ['']
    });
  }

  ngOnInit(): void {
    const matrizIdParam = this.route.snapshot.paramMap.get('matrizId');
    const disciplinaIdParam = this.route.snapshot.paramMap.get('disciplinaId');
    if (matrizIdParam && disciplinaIdParam) {
      this.matrizId = +matrizIdParam;
      this.disciplinaId = +disciplinaIdParam;
      this.carregarDados();
    } else {
      this.isLoading = false;
      this.router.navigate(['/home-professor']);
    }
  }

  carregarDados(): void {
    if (!this.matrizId || !this.disciplinaId) return;
    this.matrizService.getMatrizById(this.matrizId).subscribe(matrizData => {
      this.matriz = matrizData;
      this.disciplinaService.getDisciplinaById(this.disciplinaId!).subscribe(disciplinaData => {
        this.disciplina = disciplinaData;
        this.programaService.getProgramaById(this.disciplinaId!).subscribe(programaData => {
          if (programaData) { this.programaForm.patchValue(programaData); }
          this.isLoading = false;
        });
      });
    });
  }

  onSubmit(): void {
    if (!this.disciplinaId) return;
    const programaParaSalvar: Programa = { id: this.disciplinaId, ...this.programaForm.value };
    this.programaService.savePrograma(programaParaSalvar).subscribe(() => {
      alert('Programa salvo com sucesso!');
      this.router.navigate(['/matriz/detalhe', this.matrizId]);
    });
  }

  gerarPdf(): void {
    if (!this.disciplina || !this.matriz) return;
    const programa: Programa = { id: this.disciplinaId!, ...this.programaForm.value };
    this.pdfService.gerarPdfPrograma(programa, this.disciplina, this.matriz);
  }
}