import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo16 } from './rxjs-demo16';

describe('RxjsDemo16', () => {
  let component: RxjsDemo16;
  let fixture: ComponentFixture<RxjsDemo16>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo16],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo16);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
