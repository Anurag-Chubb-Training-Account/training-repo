import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerAddressManagement } from './customer-address-management';

describe('CustomerAddressManagement', () => {
  let component: CustomerAddressManagement;
  let fixture: ComponentFixture<CustomerAddressManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerAddressManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerAddressManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
