import { Component, signal } from '@angular/core';
import { Users } from './users/users';
import { UserSearch } from './user-search/user-search';
import { DebounceTime } from './debounce-time/debounce-time';

@Component({
  imports: [Users, UserSearch, DebounceTime],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
