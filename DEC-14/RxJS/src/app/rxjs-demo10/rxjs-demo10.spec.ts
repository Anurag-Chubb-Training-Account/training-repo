import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo10 } from './rxjs-demo10';

describe('RxjsDemo10', () => {
  let component: RxjsDemo10;
  let fixture: ComponentFixture<RxjsDemo10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo10],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo10);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
