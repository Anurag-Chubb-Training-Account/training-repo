import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Devcourses } from './devcourses';

describe('Devcourses', () => {
  let component: Devcourses;
  let fixture: ComponentFixture<Devcourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Devcourses],
    }).compileComponents();

    fixture = TestBed.createComponent(Devcourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
