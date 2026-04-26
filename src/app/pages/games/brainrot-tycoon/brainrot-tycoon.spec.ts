import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrainrotTycoon } from './brainrot-tycoon';

describe('BrainrotTycoon', () => {
  let component: BrainrotTycoon;
  let fixture: ComponentFixture<BrainrotTycoon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrainrotTycoon],
    }).compileComponents();

    fixture = TestBed.createComponent(BrainrotTycoon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
