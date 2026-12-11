import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildNew } from './child-new';

describe('ChildNew', () => {
  let component: ChildNew;
  let fixture: ComponentFixture<ChildNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildNew],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
