import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetConfirmComponentComponent } from './get-confirm-component.component';

describe('GetConfirmComponentComponent', () => {
  let component: GetConfirmComponentComponent;
  let fixture: ComponentFixture<GetConfirmComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetConfirmComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetConfirmComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
