import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormGroup, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AddressCompnent } from './address/address';
import { EducationComponent } from './education/education';
import { BasicComponent } from './basic-info/basic-info';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    AddressCompnent,
    EducationComponent,
    BasicComponent,
    HttpClientModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.newForm = this.fb.group({
      Basic: this.fb.group({}),
      Address: this.fb.group({}),
      Education: this.fb.group({})
    });
  }

  onBasicFormReady(form: FormGroup) {
    this.newForm.setControl('Basic', form);
    console.log('Received basic form from child');
  }

  onAddressFormReady(form: FormGroup) {
    this.newForm.setControl('Address', form);
  }

  getEduDetails(form: FormGroup) {
    this.newForm.setControl('Education', form);
  }

  submit() {
    if (this.newForm.valid) {
       const formData = this.newForm.value;

    this.http.post('http://localhost:3000/submit-form', formData)
      .subscribe({
        next: () => alert(formData),
         error: (err: any) => console.error('Save failed', err) 
      });
    } else {
      console.log('Form Invalid');
      this.newForm.markAllAsTouched();
    }
  }
}
