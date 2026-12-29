import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserModule } from '@angular/platform-browser';

import { EdgeComponent } from './edge.component';

describe('EdgeComponent', () => {
  let component: EdgeComponent;
  let fixture: ComponentFixture<EdgeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [BrowserModule],
      declarations: [EdgeComponent]
    });
    fixture = TestBed.createComponent(EdgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate the number of elapsed days', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date(2026, 11, 29));

    component.calkEdge('2026-12-20');

    expect(component.resultAge).toBe('9');
    expect(component.classColor).toBe('green');
    jasmine.clock().uninstall();
  });

  it('should return zero for today', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date(2026, 11, 29));

    component.calkEdge('2026-12-29');

    expect(component.resultAge).toBe('0');
    jasmine.clock().uninstall();
  });

  it('should reject a future date', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date(2026, 11, 29));

    component.calkEdge('2026-12-30');

    expect(component.resultAge).toBeUndefined();
    expect(component.classColor).toBe('red');
    jasmine.clock().uninstall();
  });
});
