import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Calorizate } from './calorizate';

describe('Calorizate', () => {
  let component: Calorizate;
  let fixture: ComponentFixture<Calorizate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Calorizate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Calorizate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
