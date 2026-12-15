import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo8 } from './rxjs-demo8';

describe('RxjsDemo8', () => {
  let component: RxjsDemo8;
  let fixture: ComponentFixture<RxjsDemo8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo8],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo8);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
