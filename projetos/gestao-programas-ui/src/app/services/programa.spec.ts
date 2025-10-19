import { TestBed } from '@angular/core/testing';

import { ProgramaService } from './programa';

describe('Programa', () => {
  let service: ProgramaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProgramaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
