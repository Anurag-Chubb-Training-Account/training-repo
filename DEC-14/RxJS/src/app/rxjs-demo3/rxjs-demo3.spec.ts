import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo3 } from './rxjs-demo3';

describe('RxjsDemo3', () => {
  let component: RxjsDemo3;
  let fixture: ComponentFixture<RxjsDemo3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo3],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
