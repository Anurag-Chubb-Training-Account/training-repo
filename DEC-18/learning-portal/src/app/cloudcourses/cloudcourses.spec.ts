import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Cloudcourses } from './cloudcourses';

describe('Cloudcourses', () => {
  let component: Cloudcourses;
  let fixture: ComponentFixture<Cloudcourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cloudcourses],
    }).compileComponents();

    fixture = TestBed.createComponent(Cloudcourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
