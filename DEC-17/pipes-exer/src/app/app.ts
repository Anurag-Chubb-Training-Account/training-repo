import { Component, signal } from '@angular/core';
import { Grades } from './grades/grades';
import { FileSize } from './file-size/file-size';
import { Discount } from './discount/discount';

@Component({
  imports: [Grades, FileSize, Discount],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

}
