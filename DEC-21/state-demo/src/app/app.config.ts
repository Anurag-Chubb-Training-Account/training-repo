import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideStore } from '@ngrx/store';

import { libraryReducer } from './library.reducer';

export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideStore({
      books: libraryReducer
    }) // books is the name of the store and we are attaching the libraryReducer reducer to it.

  ]

};