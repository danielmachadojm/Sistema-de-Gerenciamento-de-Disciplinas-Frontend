import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatrizDetalheComponent } from './matriz-detalhe';

describe('MatrizDetalhe', () => {
  let component: MatrizDetalheComponent;
  let fixture: ComponentFixture<MatrizDetalheComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatrizDetalheComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatrizDetalheComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
