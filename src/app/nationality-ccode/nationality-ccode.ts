import { Component, Output, OnInit, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormErrorComponent } from '../form-error/form-error';
@Component({
  selector: 'app-nationality-ccode',
  standalone: true,
  imports: [ ReactiveFormsModule],
  templateUrl: './nationality-ccode.html',
  styleUrl: './nationality-ccode.css'
})
export class NationalityCode implements OnInit{

  @Output() getNumCode = new EventEmitter<FormGroup>();
  countryNum !: FormGroup;

  constructor(private fb:FormBuilder){}

  countryCodes:Array<{code: string, label: string}> = [
  { code: '+91', label: '🇮🇳 India' },
  { code: '+1', label: '🇺🇸 USA' },
  { code: '+44', label: '🇬🇧 UK' },
  { code: '+61', label: '🇦🇺 Australia' },
  { code: '+81', label: '🇯🇵 Japan' },
  { code: '+49', label: '🇩🇪 Germany' },
  { code: '+33', label: '🇫🇷 France' },
  { code: '+39', label: '🇮🇹 Italy' },
  { code: '+86', label: '🇨🇳 China' },
  { code: '+7',  label: '🇷🇺 Russia' },
  { code: '+34', label: '🇪🇸 Spain' },
  { code: '+27', label: '🇿🇦 South Africa' },
  { code: '+82', label: '🇰🇷 South Korea' },
  { code: '+55', label: '🇧🇷 Brazil' },
  { code: '+966', label: '🇸🇦 Saudi Arabia' }
];



ngOnInit(){
  this.countryNum=this.fb.group({
    code: ['',[Validators.required]],
    phoneNum: ['',[Validators.required,Validators.pattern(/^\+?\d{10,15}$/)]]
  });
  this.getNumCode.emit(this.countryNum);
}



}
