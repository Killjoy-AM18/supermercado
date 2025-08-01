import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BodegaList } from './bodega-list';

describe('BodegaList', () => {
  let component: BodegaList;
  let fixture: ComponentFixture<BodegaList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BodegaList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BodegaList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
