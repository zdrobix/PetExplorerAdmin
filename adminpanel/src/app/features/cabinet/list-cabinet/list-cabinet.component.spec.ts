import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCabinetComponent } from './list-cabinet.component';

describe('ListCabinetComponent', () => {
  let component: ListCabinetComponent;
  let fixture: ComponentFixture<ListCabinetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListCabinetComponent]
    });
    fixture = TestBed.createComponent(ListCabinetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
