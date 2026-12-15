import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo15 } from './rxjs-demo15';

describe('RxjsDemo15', () => {
  let component: RxjsDemo15;
  let fixture: ComponentFixture<RxjsDemo15>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo15],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo15);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
