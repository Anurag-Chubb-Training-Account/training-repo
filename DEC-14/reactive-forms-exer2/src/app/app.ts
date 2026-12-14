import { Component, signal } from '@angular/core';
import { EmpWorkExp } from './emp-work-exp/emp-work-exp';


@Component({
  imports: [EmpWorkExp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
