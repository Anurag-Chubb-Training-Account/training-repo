import { Component, computed, inject } from '@angular/core';
import { Auth } from '../auth';
import { Data } from '../data';

@Component({
  imports: [],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  auth = inject(Auth);
  data = inject(Data);

  tickets = computed(() => {
    if(this.auth.role() === 'admin') {
      return this.data.getAdminTickets();
    }
    else if(this.auth.role() === 'user') {
      return this.data.getUserTickets();
    }
    return [];
  });

  totalTickets = computed(() => this.tickets().length);
  openTickets = computed(() => this.tickets().filter(ticket => ticket.status.toLowerCase() === 'open').length);
  resolvedTickets = computed(() => this.tickets().filter(ticket => ticket.status.toLowerCase() === 'resolved').length);
  
}
