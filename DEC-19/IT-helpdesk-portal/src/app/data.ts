import { Service, signal } from '@angular/core';

@Service()
export class Data {
    private admintickets = signal( [
        {
            id: 101,
            issue: 'Laptop not working',
            department: 'IT',
            priority: 'High',
            status: 'Resolved'
        },
        {
            id: 102,
            issue: 'VPN connection failed',
            department: 'Finance',
            priority: 'High',
            status: 'Resolved'
        },
        {
            id: 103,
            issue: 'Password reset',
            department: 'HR',
            priority: 'Low',
            status: 'Resolved'
        },
        {
            id: 104,
            issue: 'Printer not responding',
            department: 'IT',
            priority: 'Medium',
            status: 'Open'
        },
        {
            id: 105,
            issue: 'Software installation',
            department: 'IT',
            priority: 'Low',
            status: 'Resolved'
        },
        {
            id: 106,
            issue: 'Email access issue',
            department: 'Finance',
            priority: 'Medium',
            status: 'Open'
        }
    ]);

    private usertickets = signal([
        {
            id: 101,
            issue: 'Laptop not working',
            department: 'IT',
            priority: 'High',
            status: 'Resolved'
        },
         {
            id: 106,
            issue: 'Email access issue',
            department: 'Finance',
            priority: 'Medium',
            status: 'Open'
        }
    ]);

    getAdminTickets() {
        return this.admintickets();
    }

    getUserTickets() {
        return this.usertickets();
    }

    toggleStatus(id: number) {
        const ticket = this.admintickets().find(t => t.id === id);

        if (!ticket) {
            throw new Error(`Ticket ${id} not found`);
        }

        const status = ticket.status === 'Open' ? 'Resolved' : 'Open';

        this.admintickets.update(list =>
            list.map(t => t.id === id ? { ...t, status } : t)
        );

        this.usertickets.update(list =>
            list.map(t => t.id === id ? { ...t, status } : t)
        );
    }
}
