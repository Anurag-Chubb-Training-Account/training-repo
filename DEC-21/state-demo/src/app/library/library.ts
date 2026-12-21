import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import {
  addBook,
  borrowBook,
  resetBooks
} from '../library.actions';

@Component({
  selector: 'app-library',
  imports: [],
  templateUrl: './library.html',
  styleUrl: './library.css'
})
export class Library {

  store: Store<{ books: number }> = inject(Store);

  books = this.store.selectSignal(state => state.books);

  add() {
    this.store.dispatch(addBook());
  }

  borrow() {
    this.store.dispatch(borrowBook());
  }

  reset() {
    this.store.dispatch(resetBooks());
  }

}


// This code demonstrates how to connect an Angular component with the NgRx Store to manage the number of books in a Library application.

// The component:
// 1. Injects the NgRx Store.
// 2. Retrieves the current number of books from the Store.
// 3. Dispatches actions to add, borrow, or reset books.
// 4. Automatically receives updated state through a Signal.
// Let's understand it line by line.
// 1. Import statements
// import { Component, inject } from '@angular/core';
// import { Store } from '@ngrx/store';


// - Component – Used to define an Angular component.
// - inject – Used to inject dependencies into the component.
// - Store – Provided by NgRx to access and manage the application state.
// import {
//   addBook,
//   borrowBook,
//   resetBooks
// } from '../library.actions';


// Imports the three actions that we created earlier:
// - addBook() – Requests to add a book.
// - borrowBook() – Requests to borrow a book.
// - resetBooks() – Requests to reset the book count.
// 2. Component decorator
// @Component({
//   selector: 'app-library',
//   imports: [],
//   templateUrl: './library.html',
//   styleUrl: './library.css'
// })


// This defines the Angular component.
// Property	Meaning
// selector	HTML tag used to display this component.
// imports	Other standalone components, directives or pipes required by the template.
// templateUrl	HTML file associated with the component.
// styleUrl	CSS file associated with the component.
// 3. Inject the NgRx Store
// store: Store<{ books: number }> = inject(Store);


// This is one of the most important lines.

// Let's break it down:

// Store<{ books: number }>
// - Store represents the NgRx Store.
// - { books: number } defines the expected structure of the application state.
// - It tells TypeScript that the state contains a property called books whose value is a number.
// For example, the state might look like:
// {
//   books: 10
// }


// inject(Store)

// Injects the NgRx Store into the component.

// Now the component can access the state and dispatch actions.
// 4. Retrieve the books value using selectSignal()
// books = this.store.selectSignal(state => state.books);


// This line retrieves the books property from the NgRx Store as an Angular Signal.

// Let's understand it:

// this.store.selectSignal()
// - selectSignal() is an NgRx method.
// - It selects a particular piece of data from the Store.
// - It returns that data as a Signal.
// state => state.books

// This is an arrow function.
// - state represents the complete application state.
// - state.books selects only the books property.
// For example, suppose the Store contains:
// {
//   books: 10
// }


// Then:
// books = this.store.selectSignal(state => state.books);


// Creates a Signal containing 10.

// To retrieve its value, call:
// this.books()


// Important: Whenever the Store's books value changes, the Signal receives the updated value automatically.
// 5. add() method
// add() {
//   this.store.dispatch(addBook());
// }


// This method dispatches the addBook action to the NgRx Store.

// Let's understand:
// - this.store.dispatch() sends an action to the Store.
// - addBook() creates the action object.
// - The reducer handles this action and determines how the book count should change.
// For example, if the current count is 10, the reducer might update it to 11.
// 6. borrow() method
// borrow() {
//   this.store.dispatch(borrowBook());
// }


// - Dispatches the borrowBook action.
// - The reducer handles this action.
// - The reducer can decrease the book count by one.
// For example:

// 10 → 9
// 7. reset() method
// reset() {
//   this.store.dispatch(resetBooks());
// }


// - Dispatches the resetBooks action.
// - The reducer handles this action.
// - The reducer can reset the book count to its initial value, for example, 0.
// 8. Complete execution flow
// Library Component

// add() / borrow() / reset()

// Dispatch Action

// addBook() / borrowBook() / resetBooks()
// Reducer

// Processes the action and returns new state

// NgRx Store

// Maintains the updated state

// selectSignal()

// Retrieves the updated books value
// Component displays updated value

// 9. How to display the books value in HTML?
// In library.html:
// <h2>Library Management</h2>

// <p>Available Books: {{ books() }}</p>

// <button (click)="add()">Add Book</button>

// <button (click)="borrow()">Borrow Book</button>

// <button (click)="reset()">Reset Books</button>


// Here, books() retrieves the current value of the Signal.

// Whenever the Store updates the state, Angular automatically updates the displayed value.
// 10. Important concepts to remember
// Code	Purpose
// inject(Store)	Injects the NgRx Store.
// Store<{ books: number }>	Defines the expected state structure.
// selectSignal()	Selects state data as an Angular Signal.
// state => state.books	Selects the books property.
// dispatch()	Sends an action to the Store.
// addBook()	Creates the Add Book action.
// One important distinction
// - selectSignal() is used to read data from the Store.
// - dispatch() is used to send actions requesting changes to the Store.
// - The Reducer determines the new state.
// The component does not directly modify the Store's state.

// Note: This component assumes that you have already configured the NgRx Store with a reducer registered under the books key. Without that configuration, the component will not have the expected state available.