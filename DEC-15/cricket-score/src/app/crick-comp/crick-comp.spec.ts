import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CrickComp } from './crick-comp';

describe('CrickComp', () => {
  let component: CrickComp;
  let fixture: ComponentFixture<CrickComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrickComp],
    }).compileComponents();

    fixture = TestBed.createComponent(CrickComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
