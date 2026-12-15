import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { RxjsDemo6 } from './rxjs-demo6/rxjs-demo6';
import { RxjsDemo10 } from './rxjs-demo10/rxjs-demo10';
import { RxjsDemo11 } from './rxjs-demo11/rxjs-demo11';
import { RxjsDemo7 } from './rxjs-demo7/rxjs-demo7';

@Component({
  imports: [RouterOutlet, RxjsDemo11, RxjsDemo7],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('RxJS');
}
