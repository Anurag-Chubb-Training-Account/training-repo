import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe, ReactiveFormsModule],
  selector: 'app-customer-address-management',
  styleUrl: './customer-address-management.css',
  templateUrl: './customer-address-management.html',
})
export class CustomerAddressManagement {
  addressForm = new FormGroup({
    customerName: new FormControl('', Validators.required),
    mobileNumber: new FormControl<null | number>(null, [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
    customerAddresses: new FormArray([
      new FormControl('', Validators.required)
    ])
  });

  get customerAddresses() {
    return this.addressForm.controls.customerAddresses;
  }

  addCustomerAddress() {
    this.customerAddresses.push(new FormControl('', Validators.required));
  }

  removeCustomerAddress(index: number) {
    this.customerAddresses.removeAt(index);
  }

  submitted = false;

  submitForm(){
    if(this.addressForm.valid)
      this.submitted = true;
  }

  resetForm(){
    this.addressForm.reset();
    this.submitted = false;
  }

}
