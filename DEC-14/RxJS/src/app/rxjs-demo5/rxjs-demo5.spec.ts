import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo5 } from './rxjs-demo5';

describe('RxjsDemo5', () => {
  let component: RxjsDemo5;
  let fixture: ComponentFixture<RxjsDemo5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo5],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo5);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
