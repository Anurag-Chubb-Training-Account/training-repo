import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo17 } from './rxjs-demo17';

describe('RxjsDemo17', () => {
  let component: RxjsDemo17;
  let fixture: ComponentFixture<RxjsDemo17>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo17],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo17);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
