import { inject, Service } from '@angular/core';

@Service()
export class Employee {

    getEmployees() {
        return ['Rahul', 'Priya', 'David', 'Sneha']; // api call -- database
    }

    // service is created to keep the calling of apis part separate from the component for better code reusability
    // this allows multiple components to use the same service without duplicating code
}
