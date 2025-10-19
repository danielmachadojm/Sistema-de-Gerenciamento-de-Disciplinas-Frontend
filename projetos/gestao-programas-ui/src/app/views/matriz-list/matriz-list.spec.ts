import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatrizList } from './matriz-list';

describe('MatrizList', () => {
  let component: MatrizList;
  let fixture: ComponentFixture<MatrizList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatrizList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatrizList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
