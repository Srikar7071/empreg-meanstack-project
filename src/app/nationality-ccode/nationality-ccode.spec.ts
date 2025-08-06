import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NationalityCcode } from './nationality-ccode';

describe('NationalityCcode', () => {
  let component: NationalityCcode;
  let fixture: ComponentFixture<NationalityCcode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NationalityCcode]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NationalityCcode);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
