import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-box.component.html',
  styleUrl: './search-box.component.css'
})
export class SearchBoxComponent {
  private router = inject(Router);
  term = '';

  search(): void {
    this.router.navigate(['/products'], { queryParams: { q: this.term.trim() || null } });
  }
}
