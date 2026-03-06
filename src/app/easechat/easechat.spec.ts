import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Easechat } from './easechat';

describe('Easechat', () => {
  let component: Easechat;
  let fixture: ComponentFixture<Easechat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Easechat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Easechat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
