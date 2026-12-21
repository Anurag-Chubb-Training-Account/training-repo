import { Service, signal } from '@angular/core';

@Service()
export class Books {
    totalBooks = signal<number>(50);

    getAvailableBooks() {
        return this.totalBooks();
    }

    addBooks(quantity: number) {
        if(quantity >= 0)
            this.totalBooks.update(current => current + quantity);
    }

    borrowBooks(quantity: number) {
        if(quantity <= this.totalBooks()) {
            this.totalBooks.update(current => current - quantity);
        }
    }

    returnBooks(quantity: number) {
        this.totalBooks.update(current => current + quantity);
    }

    isAvailable(quantity: number) {
        return quantity <= this.totalBooks();
    }

}
