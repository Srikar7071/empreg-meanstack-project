import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormErrorComponent } from '../form-error/form-error';

@Component({
  selector: 'app-basic',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormErrorComponent],
  templateUrl : './basic-info.html',
  styleUrls: ['./basic-info.css']

  })
export class BasicComponent implements OnInit {
  @Output() formReady = new EventEmitter<FormGroup>();
  basicForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.basicForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      dob: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      gender: ['', Validators.required]
    });

    this.formReady.emit(this.basicForm);
  }
}