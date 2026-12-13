import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  model = { name: '', email: '', phone: '', topic: '', message: '' };
  topics = ['Order status', 'Returns and refunds', 'Product question', 'Feedback', 'Other'];
  submitted = false;
  submittedName = '';

  onSubmit(form: NgForm): void {
    if (form.invalid) { return; }
    this.submittedName = this.model.name;
    console.log('Contact form submitted:', this.model);
    this.submitted = true;
    form.resetForm({ name: '', email: '', phone: '', topic: '', message: '' });
  }

  sendAnother(): void {
    this.submitted = false;
  }
}
