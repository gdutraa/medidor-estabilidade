import { TestBed } from '@angular/core/testing';
import { AcelerometroService } from './acelerometro.service';

describe('AcelerometroService', () => {
  let service: AcelerometroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcelerometroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
