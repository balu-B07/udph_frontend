import { TestBed } from '@angular/core/testing';

import { HttpwrapperService } from './httpwrapper.service';

describe('HttpwrapperService', () => {
  let service: HttpwrapperService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HttpwrapperService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
