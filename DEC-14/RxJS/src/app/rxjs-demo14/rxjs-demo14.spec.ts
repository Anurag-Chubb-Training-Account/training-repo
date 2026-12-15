import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo14 } from './rxjs-demo14';

describe('RxjsDemo14', () => {
  let component: RxjsDemo14;
  let fixture: ComponentFixture<RxjsDemo14>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo14],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo14);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
