import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Exer2 } from './exer2/exer2';
import { Exer3 } from './exer3/exer3';
import { Exer4 } from './exer4/exer4';
import { Exer5 } from './exer5/exer5';
import { Exer6 } from './exer6/exer6';
import { Exer7 } from './exer7/exer7';
import { Exer1 } from './exer1/exer1';

@Component({
  imports: [RouterOutlet, Exer1],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('RxJS-exer');
}
