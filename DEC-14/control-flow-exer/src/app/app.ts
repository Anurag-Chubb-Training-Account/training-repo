import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  students = [
 { name: 'Rahul', marks: 85 },
 { name: 'Priya', marks: 72 },
 { name: 'David', marks: 45 },
 { name: 'Sneha', marks: 30 },
 { name: 'Arjun', marks: 95 }
];

products = [
 { id: 101, name: 'Laptop', stock: 10 },
 { id: 102, name: 'Mouse', stock: 0 },
 { id: 103, name: 'Keyboard', stock: 3 },
 { id: 104, name: 'Monitor', stock: 15 }
];

day = 1;

cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];

deleteCity(ind: number){
  this.cities = this.cities.filter((c, i) => i !== ind);
}

clearCities(){
  this.cities = [];
}

show = true;

}
