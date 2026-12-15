import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo18 } from './rxjs-demo18';

describe('RxjsDemo18', () => {
  let component: RxjsDemo18;
  let fixture: ComponentFixture<RxjsDemo18>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo18],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo18);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
