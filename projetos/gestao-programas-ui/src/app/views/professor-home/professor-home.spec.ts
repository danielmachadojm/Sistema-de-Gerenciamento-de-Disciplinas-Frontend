import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessorHomeComponent } from './professor-home';

describe('ProfessorHome', () => {
  let component: ProfessorHomeComponent;
  let fixture: ComponentFixture<ProfessorHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessorHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessorHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
