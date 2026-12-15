import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo19 } from './rxjs-demo19';

describe('RxjsDemo19', () => {
  let component: RxjsDemo19;
  let fixture: ComponentFixture<RxjsDemo19>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo19],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo19);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
