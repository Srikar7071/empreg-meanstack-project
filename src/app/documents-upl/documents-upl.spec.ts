import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentsUpl } from './documents-upl';

describe('DocumentsUpl', () => {
  let component: DocumentsUpl;
  let fixture: ComponentFixture<DocumentsUpl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentsUpl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentsUpl);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
