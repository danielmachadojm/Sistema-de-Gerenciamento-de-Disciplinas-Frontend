import { TestBed } from '@angular/core/testing';
// Ferramentas para testar requisições HTTP sem uma API real
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

// Importe o serviço e a interface que você quer testar
import { Professor, ProfessorService } from './professor';

// Bloco principal que agrupa os testes para o ProfessorService
describe('ProfessorService', () => {
  let service: ProfessorService;
  let httpTestingController: HttpTestingController; // Um "controlador" para nossas falsas requisições HTTP

  // Esta função é executada ANTES de cada teste ('it')
  beforeEach(() => {
    // TestBed é a principal ferramenta de testes do Angular.
    // Ele cria um "mini-módulo" Angular apenas para este teste.
    TestBed.configureTestingModule({
      imports: [
        // Importamos o módulo de teste HTTP no lugar do HttpClient real
        HttpClientTestingModule
      ],
      providers: [
        // Dizemos ao TestBed que ele pode precisar criar uma instância do ProfessorService
        ProfessorService
      ]
    });

    // Agora, pedimos ao TestBed para nos dar as instâncias que configuramos:
    service = TestBed.inject(ProfessorService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  // Esta função é executada DEPOIS de cada teste, para garantir que não há requisições pendentes
  afterEach(() => {
    httpTestingController.verify();
  });


  // 1º Teste: O mais simples. Apenas verifica se o serviço foi criado com sucesso.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  // 2º Teste: Um teste real para o método getProfessores()
  it('should retrieve all professors via GET request', () => {
    // 1. Crie os dados falsos que esperamos que a API retorne
    const mockProfessores: Professor[] = [
      { id: 1, numeroRegistro: 'REG123', nomeCompleto: 'Carlos Santana', escola: 'Escola de TI', ativo: true },
      { id: 2, numeroRegistro: 'REG456', nomeCompleto: 'Ana Maria Braga', escola: 'Escola de Saúde', ativo: false }
    ];

    // 2. Chame o método do serviço. A requisição HTTP ainda não foi disparada,
    // o subscribe() só será executado quando "simularmos" a resposta.
    service.getProfessores().subscribe(professores => {
      // 4. Quando a resposta chegar, verificamos se os dados são os que esperamos
      expect(professores.length).toBe(2);
      expect(professores).toEqual(mockProfessores);
    });

    // 3. Agora, usamos o controlador para "capturar" a requisição pendente.
    // Esperamos que uma requisição tenha sido feita para esta URL específica.
    const req = httpTestingController.expectOne(service['apiUrl']);

    // Verificamos se o método da requisição foi um GET.
    expect(req.request.method).toEqual('GET');

    // Finalmente, "simulamos" a resposta da API, enviando nossos dados falsos.
    // Isso fará com que o bloco subscribe() acima seja executado.
    req.flush(mockProfessores);
  });
});