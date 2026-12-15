import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo7 } from './rxjs-demo7';

describe('RxjsDemo7', () => {
  let component: RxjsDemo7;
  let fixture: ComponentFixture<RxjsDemo7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo7],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo7);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
