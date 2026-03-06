import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hardchat } from './hardchat';

describe('Hardchat', () => {
  let component: Hardchat;
  let fixture: ComponentFixture<Hardchat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hardchat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hardchat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
