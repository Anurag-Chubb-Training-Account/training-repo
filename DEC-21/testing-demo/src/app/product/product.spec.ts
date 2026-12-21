import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;

  const mockDiscountService = {
    getDiscountPercentage: vi.fn()
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Product],
      providers: [
        {
          provide: Discount,
          useValue: mockDiscountService
        }
      ]
    });

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
  });

  it('should create the product component', ()=>{
    expect(component).toBeTruthy();
  });

  it('should calculate final price with discount 10%', ()=>{
    mockDiscountService.getDiscountPercentage.mockReturnValue(10);
    component.calculateFinalPrice();

    expect(component.discountedPrice()).toBe(1800);
  });

  it('should calculate final price with discount 25%', ()=>{
    mockDiscountService.getDiscountPercentage.mockReturnValue(25);
    component.calculateFinalPrice();

    expect(component.discountedPrice()).toBe(1500);
  });


  it('should calculate final price with discount 0%', ()=>{
    mockDiscountService.getDiscountPercentage.mockReturnValue(0);
    component.calculateFinalPrice();

    expect(component.discountedPrice()).toBe(2000);
  });

  it('should calculate final price with discount 50%', ()=>{
    mockDiscountService.getDiscountPercentage.mockReturnValue(50);
    component.calculateFinalPrice();

    expect(component.discountedPrice()).toBe(1000);
  });

  it('should calculate final price with discount 100%', ()=>{
    mockDiscountService.getDiscountPercentage.mockReturnValue(100);
    component.calculateFinalPrice();

    expect(component.discountedPrice()).toBe(0);
  });


});


