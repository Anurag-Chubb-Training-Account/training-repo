import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo9 } from './rxjs-demo9';

describe('RxjsDemo9', () => {
  let component: RxjsDemo9;
  let fixture: ComponentFixture<RxjsDemo9>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo9],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo9);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
