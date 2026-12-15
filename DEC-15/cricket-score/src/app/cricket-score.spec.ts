import { TestBed } from '@angular/core/testing';
import { CricketScore } from './cricket-score';

describe('CricketScore', () => {
  let service: CricketScore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CricketScore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
