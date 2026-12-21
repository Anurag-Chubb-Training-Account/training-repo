import { createAction } from '@ngrx/store';

export const addBook = createAction('[Library] Add Book');

export const borrowBook = createAction('[Library] Borrow Book');

export const resetBooks = createAction('[Library] Reset Books');

//Yes—on() in the reducer must receive the same action creator that actions.ts exports. In your example, addBook, borrowBook, and resetBooks are imported from library.actions, so those names must match the exported action creators.

// You can use an import alias if you want a different local name, but it still refers to the same action creator:


// This code demonstrates how to create Actions in NgRx. These actions represent events or operations that can happen in a Library application.
// 1. Import createAction
// import { createAction } from '@ngrx/store';


// - createAction is a function provided by NgRx.
// - It is used to create actions that describe events in the application.
// - These actions can be dispatched by components to request changes to the application state.
// 2. Create the addBook action
// export const addBook = createAction('[Library] Add Book');


// - export allows other files to import and use this action.
// - const addBook creates a constant that holds the action creator.
// - createAction() creates the action.
// - '[Library] Add Book' is the action type.
// Meaning: Represents an event where a book needs to be added to the library.
// 3. Create the borrowBook action
// export const borrowBook = createAction('[Library] Borrow Book');


// - Creates an action representing the borrowing of a book.
// - When dispatched, it informs the reducer that a book borrowing operation has been requested.
// 4. Create the resetBooks action
// export const resetBooks = createAction('[Library] Reset Books');


// - Creates an action representing the resetting of the book data.
// - When dispatched, it informs the reducer that the library state needs to be reset.
// 5. What does '[Library] Add Book' mean?
// You might wonder why we write [Library] inside square brackets.

// It is a naming convention used in NgRx to identify the source or feature associated with an action.
// Action type	Meaning
// [Library] Add Book	Add a book in the Library feature.
// [Library] Borrow Book	Borrow a book in the Library feature.
// [Library] Reset Books	Reset the Library state.
// It helps distinguish actions belonging to different features.