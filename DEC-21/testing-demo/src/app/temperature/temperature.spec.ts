import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature],
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Initial temperature should be 24', () => {
    expect(component.temp()).toBe(24);
  });

  it('should increase the temperature', () => {
    component.increase();
    expect(component.temp()).toBe(25);
  });

  it('should decrease the temperature', () => {
    component.decrease();
    expect(component.temp()).toBe(23);
  });

  it('should increase twice and reset the temperature', () => {
    component.increase();
    component.increase();
    expect(component.temp()).toBe(26);
    component.reset();
    expect(component.temp()).toBe(24);
  });

  it('should not increase above 30', () => {
    for(let i = 1; i <= 6; i++) {
      component.increase();
    }
    expect(component.temp()).toBe(30);

    component.increase();
    expect(component.temp()).toBe(30);
  });

  it('should not decrease below 16', () => {
    for(let i = 1; i <= 8; i++) {
      component.decrease();
    }
    expect(component.temp()).toBe(16);

    component.decrease();
    expect(component.temp()).toBe(16);
  });

  it('increase button should work correctly', () => {
    const increaseButton = fixture.nativeElement.querySelector('#increase');
    increaseButton.click();
    fixture.detectChanges();

    const temperatureDisplay = fixture.nativeElement.querySelector('#temperature');
    expect(temperatureDisplay.textContent.trim()).toBe('25°C');
  });

  it('decrease button should work correctly', () => {
    const decreaseButton = fixture.nativeElement.querySelector('#decrease');
    decreaseButton.click();
    fixture.detectChanges();

    const temperatureDisplay = fixture.nativeElement.querySelector('#temperature');
    expect(temperatureDisplay.textContent.trim()).toBe('23°C');
  });

  it('reset button should work correctly after increasing', () => {
    const increaseButton = fixture.nativeElement.querySelector('#increase');
    increaseButton.click();
    fixture.detectChanges();

    let temperatureDisplay = fixture.nativeElement.querySelector('#temperature');
    expect(temperatureDisplay.textContent.trim()).toBe('25°C');

    const resetButton = fixture.nativeElement.querySelector('#reset');
    resetButton.click();
    fixture.detectChanges();

    temperatureDisplay = fixture.nativeElement.querySelector('#temperature');
    expect(temperatureDisplay.textContent.trim()).toBe('24°C');
  });

});
