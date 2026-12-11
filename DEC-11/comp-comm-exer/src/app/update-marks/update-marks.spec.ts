import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpdateMarks } from './update-marks';

describe('UpdateMarks', () => {
  let component: UpdateMarks;
  let fixture: ComponentFixture<UpdateMarks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateMarks],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateMarks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
