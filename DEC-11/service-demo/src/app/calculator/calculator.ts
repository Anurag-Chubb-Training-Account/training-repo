import { Component, inject } from '@angular/core';
import { CalculatorService } from '../calculator-service';

@Component({
  imports: [],
  selector: 'app-calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {
  calculatorService = inject(CalculatorService);
  flag = 0;

  add(){
    this.calculatorService.add();
    this.flag = 1;
  }

  subtract(){
    this.calculatorService.subtract();
    this.flag = 2;
  }

  multiply(){
    this.calculatorService.multiply();
    this.flag = 3;
  }

  divide(){
    this.calculatorService.divide();
    this.flag = 4;
  }

}
