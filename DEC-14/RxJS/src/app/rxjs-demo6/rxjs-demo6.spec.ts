import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo6 } from './rxjs-demo6';

describe('RxjsDemo6', () => {
  let component: RxjsDemo6;
  let fixture: ComponentFixture<RxjsDemo6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo6],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo6);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
