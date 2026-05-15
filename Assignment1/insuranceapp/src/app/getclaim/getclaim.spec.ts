import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Getclaim } from './getclaim';

describe('Getclaim', () => {
  let component: Getclaim;
  let fixture: ComponentFixture<Getclaim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Getclaim],
    }).compileComponents();

    fixture = TestBed.createComponent(Getclaim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
