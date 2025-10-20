import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Programa } from './programa';
import { Disciplina } from './disciplina';
import { Matriz } from './matriz';

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  constructor() { }

  gerarPdfPrograma(programa: Programa, disciplina: Disciplina, matriz: Matriz) {
    const doc = new jsPDF();
    const margin = 15;
    const pageWidth = doc.internal.pageSize.getWidth();
    const textWidth = pageWidth - margin * 2;
    let lastY = margin;

    const addTitle = (text: string) => {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text(text, pageWidth / 2, lastY, { align: 'center' });
      lastY += 10;
    };

    const addSection = (title: string, content: string) => {
      if (lastY > 260) { doc.addPage(); lastY = margin; }
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(title, margin, lastY);
      lastY += 7;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(content || 'Não preenchido.', textWidth);
      doc.text(lines, margin, lastY);
      lastY += (lines.length * 4) + 10;
    };

    addTitle('PROGRAMA DA DISCIPLINA');
    lastY += 5;

    autoTable(doc, {
          startY: lastY,
          theme: 'grid',
          styles: { fontSize: 9, cellPadding: 2 },
          
          headStyles: {
            fillColor: '#3d0052', // Fundo do cabeçalho (roxo escuro)
            textColor: '#FFFFFF', // Texto do cabeçalho (branco para contrastar)
            fontStyle: 'bold'
          },
          bodyStyles: {
            textColor: '#333333' // Cor do texto do corpo da tabela (preto suave)
          },
          head: [[
            { content: 'CURSO', styles: { fontStyle: 'bold' } },
            { content: 'DISCIPLINA', styles: { fontStyle: 'bold' } }
          ]],
          body: [[
            // LINHA CORRIGIDA (sem "Nome: ")
            `${matriz.nome}\nHabilitação: ${matriz.habilitacao}\nTurno: ${matriz.turno}\nPeríodo: ${matriz.periodoIngresso}`,
            
            // LINHA CORRIGIDA (acessando o nome do professor corretamente)
            `Nome: ${disciplina.nome} (${disciplina.sigla})\nCarga Horária: ${disciplina.cargaHoraria}h\nProfessor: ${matriz.professorCoordenador?.nomeCompleto}`
          ]]
        });
    lastY = (doc as any).lastAutoTable.finalY + 10;

    addSection('1. EMENTA', programa.ementa);
    addSection('2. OBJETIVO GERAL', programa.objetivoGeral);
    addSection('3. OBJETIVOS ESPECÍFICOS', programa.objetivosEspecificos);
    addSection('4. CONTEÚDO PROGRAMÁTICO', programa.conteudoProgramatico);
    addSection('5. METODOLOGIA DE ENSINO', programa.metodologia);
    addSection('6. CRITÉRIOS DE AVALIAÇÃO', programa.avaliacao);
    addSection('7. BIBLIOGRAFIA BÁSICA', programa.bibliografiaBasica);
    addSection('8. BIBLIOGRAFIA COMPLEMENTAR', programa.bibliografiaComplementar);

    doc.save(`Programa_da_Disciplina_${disciplina.sigla}.pdf`);
  }
}