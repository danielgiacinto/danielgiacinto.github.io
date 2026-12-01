import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

/**
 * Revela el elemento con un desplazamiento suave cuando entra en pantalla.
 * Uso: <div appRevelar></div>, <div appRevelar="derecha" [revelarRetraso]="120"></div>
 * Al terminar la transición quita sus clases, para no interferir con los estilos
 * de hover propios del componente.
 */
@Directive({
  selector: '[appRevelar]'
})
export class RevelarDirective implements OnInit, OnDestroy {

  @Input() appRevelar: '' | 'abajo' | 'izquierda' | 'derecha' | 'escala' = '';
  @Input() revelarRetraso = 0;

  private observador?: IntersectionObserver;
  private temporizador = 0;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const nodo = this.el.nativeElement;
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducido || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const direccion = this.appRevelar || 'abajo';
    nodo.classList.add('revelar', `revelar-${direccion}`);
    nodo.style.setProperty('--revelar-retraso', `${this.revelarRetraso}ms`);

    this.observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) {
          return;
        }
        nodo.classList.add('revelado');
        this.observador?.disconnect();
        this.temporizador = window.setTimeout(() => this.limpiar(), this.revelarRetraso + 1100);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    this.observador.observe(nodo);
  }

  ngOnDestroy() {
    this.observador?.disconnect();
    window.clearTimeout(this.temporizador);
  }

  private limpiar() {
    const nodo = this.el.nativeElement;
    nodo.classList.remove('revelar', 'revelado', 'revelar-abajo', 'revelar-izquierda', 'revelar-derecha', 'revelar-escala');
    nodo.style.removeProperty('--revelar-retraso');
  }
}
