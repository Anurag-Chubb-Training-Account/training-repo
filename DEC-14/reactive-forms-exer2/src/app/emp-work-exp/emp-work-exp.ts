import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [JsonPipe, ReactiveFormsModule],
  selector: 'app-emp-work-exp',
  styleUrl: './emp-work-exp.css',
  templateUrl: './emp-work-exp.html',
})
export class EmpWorkExp {
  empForm = new FormGroup({
    empName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    workExp: new FormArray([
      this.createExp()
    ])
  });

  createExp() {
    return new FormGroup({
      compName: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      years: new FormControl<null | number>(null, Validators.required),
      prevSal: new FormControl<null | number>(null, Validators.required)
    });
  }

  get workExp(){
    return this.empForm.controls.workExp;
  }

  addExp() {
    this.workExp.push(this.createExp());
  }

  removeExp(index: number) {
    this.workExp.removeAt(index);
  }

  submitted = false;

  submit(){
    if(this.empForm.valid && this.workExp.length > 0){
      this.submitted = true;
    }
  }

  reset(){
    this.empForm.reset();
    this.submitted = false;
  }

  get totalExp() {
    let total = 0;
    for(let exp of this.workExp.controls){
      total += exp.controls.years.value || 0;
    }
    return total;
  }
}
