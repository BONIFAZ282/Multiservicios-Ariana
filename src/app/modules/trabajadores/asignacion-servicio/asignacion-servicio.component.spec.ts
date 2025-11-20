import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignacionServicioComponent } from './asignacion-servicio.component';

describe('AsignacionServicioComponent', () => {
  let component: AsignacionServicioComponent;
  let fixture: ComponentFixture<AsignacionServicioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsignacionServicioComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AsignacionServicioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
