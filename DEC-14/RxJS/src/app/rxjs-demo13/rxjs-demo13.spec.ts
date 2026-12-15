import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo13 } from './rxjs-demo13';

describe('RxjsDemo13', () => {
  let component: RxjsDemo13;
  let fixture: ComponentFixture<RxjsDemo13>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo13],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo13);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
