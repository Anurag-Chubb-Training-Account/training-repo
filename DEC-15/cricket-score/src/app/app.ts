import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Subscribers } from './subscribers/subscribers';
import { CrickComp } from './crick-comp/crick-comp';

@Component({
  imports: [RouterOutlet, Subscribers, CrickComp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cricket-score');
}
