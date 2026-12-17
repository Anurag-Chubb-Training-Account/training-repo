import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Highlight } from './highlight';
import { Fontsize } from './fontsize';

@Component({
  imports: [RouterOutlet, Highlight, Fontsize],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  
}
