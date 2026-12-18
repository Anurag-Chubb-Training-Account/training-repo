import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Databasecourses } from './databasecourses';

describe('Databasecourses', () => {
  let component: Databasecourses;
  let fixture: ComponentFixture<Databasecourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Databasecourses],
    }).compileComponents();

    fixture = TestBed.createComponent(Databasecourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
