import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BodegaForm } from './bodega-form';

describe('BodegaForm', () => {
  let component: BodegaForm;
  let fixture: ComponentFixture<BodegaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BodegaForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BodegaForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
