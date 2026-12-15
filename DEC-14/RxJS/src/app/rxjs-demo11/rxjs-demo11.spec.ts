import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsDemo11 } from './rxjs-demo11';

describe('RxjsDemo11', () => {
  let component: RxjsDemo11;
  let fixture: ComponentFixture<RxjsDemo11>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo11],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo11);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
