import { Service } from '@angular/core';

@Service()
export class CalculatorService {
    a = 6;
    b = 3;
    result = 0;

    add(){
         this.result = this.a + this.b;
    }

    subtract(){
        this.result = this.a - this.b;
    }

    multiply(){
        this.result = this.a * this.b;
    }

    divide(){
        this.result = this.a / this.b;
    }
}
