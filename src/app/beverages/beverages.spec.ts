import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Beverages } from './beverages';

describe('Beverages', () => {
  let component: Beverages;
  let fixture: ComponentFixture<Beverages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Beverages],
    }).compileComponents();

    fixture = TestBed.createComponent(Beverages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
