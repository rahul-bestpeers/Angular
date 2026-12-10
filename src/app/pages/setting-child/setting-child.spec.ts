import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SettingChild } from './setting-child';

describe('SettingChild', () => {
  let component: SettingChild;
  let fixture: ComponentFixture<SettingChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingChild],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
