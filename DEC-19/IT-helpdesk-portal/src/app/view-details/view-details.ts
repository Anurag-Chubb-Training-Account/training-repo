import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Data } from '../data';
import { Auth } from '../auth';

@Component({
  imports: [],
  selector: 'app-view-details',
  styleUrl: './view-details.css',
  templateUrl: './view-details.html',
})
export class ViewDetails {
  currentRoute = inject(ActivatedRoute);
  data = inject(Data);
  auth = inject(Auth);
  
  ticketId = Number(this.currentRoute.snapshot.paramMap.get('id'));

  ticket = computed(() => {
    const role = this.auth.role();

    if (role === 'admin') {
      return this.data.getAdminTickets().find(t => t.id === this.ticketId);
    }

    if (role === 'user') {
      return this.data.getUserTickets().find(t => t.id === this.ticketId);
    }

    return undefined;
  });

}
