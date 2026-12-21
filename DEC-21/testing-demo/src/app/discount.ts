import { Service } from '@angular/core';

@Service()
export class Discount {
    getDiscountPercentage() {
        return 25;
    }
}
