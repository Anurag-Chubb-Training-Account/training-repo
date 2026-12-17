import { Component } from '@angular/core';
import { FileSizePipe } from '../file-size-pipe';

@Component({
  imports: [FileSizePipe],
  selector: 'app-file-size',
  styleUrl: './file-size.css',
  templateUrl: './file-size.html',
})
export class FileSize {
  file = [500, 1024, 2048, 1048576, 1073741824];
}
