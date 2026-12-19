import { Component, computed, inject, signal } from '@angular/core';
import { Data } from '../data';
import { Auth } from '../auth';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-ticket',
  styleUrl: './ticket.css',
  templateUrl: './ticket.html',
})
export class Ticket {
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

  selectedPriority = signal('all');

  filteredTickets = computed(() => {
    const priority = this.selectedPriority();
    if(priority === 'all') {
      return this.tickets();
    }
    return this.tickets().filter(ticket => ticket.priority.toLowerCase() === priority);
  });
}
