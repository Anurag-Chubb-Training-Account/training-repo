import { TestBed } from '@angular/core/testing';
import { Books } from './books';

describe('Books Service', () => {
  let service: Books;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Books);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('check initial book count', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should add 10 books correctly', () => {
    service.addBooks(10);
    expect(service.getAvailableBooks()).toBe(60);
  });

  it('should borrow 5 books correctly', () => {
    service.borrowBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('attempts to borrow more books than available', () => {
    service.borrowBooks(60);
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('borrow 10 books and return 5 correctly', () => {
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('check availability of 20 books', () => {
    expect(service.isAvailable(20)).toBe(true);
  });
  
  it('check availability of 100 books', () => {
    expect(service.isAvailable(100)).toBe(false);
  });

  it('attempt to add a negative quantity', () => {
    service.addBooks(-5);
    expect(service.getAvailableBooks()).toBe(50);
  });


});
