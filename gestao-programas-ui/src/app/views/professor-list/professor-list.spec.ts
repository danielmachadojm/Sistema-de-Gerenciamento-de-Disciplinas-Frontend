import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessorListComponent } from './professor-list';

describe('ProfessorList', () => {
  let component: ProfessorListComponent;
  let fixture: ComponentFixture<ProfessorListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessorListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessorListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
