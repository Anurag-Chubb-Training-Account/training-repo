import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  facts = [
    { value: '2M+', label: 'orders delivered' },
    { value: '450+', label: 'cities served' },
    { value: '4.4/5', label: 'average rating' },
    { value: '7 days', label: 'easy returns' }
  ];
  values = [
    { title: 'Fair prices', text: 'We show the maximum retail price next to our price so you always see what you save.' },
    { title: 'Honest listings', text: 'Every product page says what is in the box and what is not.' },
    { title: 'Fast, tracked delivery', text: 'Most orders reach you within three days, and free delivery starts at ₹499.' }
  ];
}
