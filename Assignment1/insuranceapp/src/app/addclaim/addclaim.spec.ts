import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addclaim } from './addclaim';

describe('Addclaim', () => {
  let component: Addclaim;
  let fixture: ComponentFixture<Addclaim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addclaim],
    }).compileComponents();

    fixture = TestBed.createComponent(Addclaim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
