import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo12 } from './rxjs-demo12';

describe('RxjsDemo12', () => {
  let component: RxjsDemo12;
  let fixture: ComponentFixture<RxjsDemo12>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo12],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo12);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
