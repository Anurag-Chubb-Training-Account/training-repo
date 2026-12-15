import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo4 } from './rxjs-demo4';

describe('RxjsDemo4', () => {
  let component: RxjsDemo4;
  let fixture: ComponentFixture<RxjsDemo4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo4],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
