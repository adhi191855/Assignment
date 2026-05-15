import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Updateclaim } from './updateclaim';

describe('Updateclaim', () => {
  let component: Updateclaim;
  let fixture: ComponentFixture<Updateclaim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Updateclaim],
    }).compileComponents();

    fixture = TestBed.createComponent(Updateclaim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
