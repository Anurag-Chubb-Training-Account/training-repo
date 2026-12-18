import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  router = inject(Router);

  get selectedCategory() {

    const url = this.router.url;

    if (url.includes('development'))
      return 'Development';

    if (url.includes('cloud'))
      return 'Cloud';

    if (url.includes('database'))
      return 'Database';

    return 'All';
  }
  
}
