import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature',
  styleUrl: './temperature.css',
  templateUrl: './temperature.html',
})
export class Temperature {
  temp = signal<number>(24);

  increase() {
    if(this.temp() <= 29)
      this.temp.update(value => value + 1);
  }

  decrease() {
    if(this.temp() > 16)
      this.temp.update(value => value - 1);
  }

  reset() {
    this.temp.set(24);
  }
}
