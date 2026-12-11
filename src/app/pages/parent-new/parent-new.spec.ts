import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ParentNew } from './parent-new';

describe('ParentNew', () => {
  let component: ParentNew;
  let fixture: ComponentFixture<ParentNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentNew],
    }).compileComponents();

    fixture = TestBed.createComponent(ParentNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
