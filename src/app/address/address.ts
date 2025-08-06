import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-address',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './address.html',
  styleUrls: ['./address.css'],
})



export class AddressCompnent implements OnInit {
  @Output() addressFormReady = new EventEmitter<FormGroup>();
  addressForm!: FormGroup;
  cities: string[] = [
    'Vizag',
    'Vizianagaram',
    'Srikakulam',
    'Kakinada',
    'Rajahmundry',
    'Amalapuram',
    'Eluru',
    'Bhimavaram',
    'Vijayawada',
    'Machilipatnam',
    'CRDA',
    'Guntur',
    'Bapatla',
    'Narasaraopeta',
    'Ongole',
    'Cheerala',
    'Nellore',
    'Tirupati',
    'Chittoor',
    'Kadapa',
    'Ananthapur',
    'Kurnool',
    'Nandyal',
    'Greater Piduguralla'
  ];
  states: string[] = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal'
  ];

  constructor(private fbuild: FormBuilder) {}
  ngOnInit(): void {
    this.addressForm = this.fbuild.group({
      tempAddress: this.fbuild.group({
        houseNum: ['', Validators.required],
        street: ['', Validators.required],
        town: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required]
      }),
      permAddress: this.fbuild.group({
        houseNum: ['', Validators.required],
        street: ['', Validators.required],
        town: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required]
      }),
    });
    this.addressFormReady.emit(this.addressForm);
  }
   copyTempToPerm(): void {
    const temp = this.addressForm.get('tempAddress')?.value;
    this.addressForm.get('permAddress')?.patchValue(temp);
  }
}
