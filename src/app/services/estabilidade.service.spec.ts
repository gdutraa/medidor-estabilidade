import { TestBed } from '@angular/core/testing';
import { EstabilidadeService } from './estabilidade.service';

describe('EstabilidadeService', () => {
  let service: EstabilidadeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstabilidadeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
