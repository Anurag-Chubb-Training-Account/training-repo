import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmpWorkExp } from './emp-work-exp';

describe('EmpWorkExp', () => {
  let component: EmpWorkExp;
  let fixture: ComponentFixture<EmpWorkExp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpWorkExp],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpWorkExp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
