import { Component, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';

interface DatoHero {
  valor: number;
  actual: number;
  prefijo: string;
  texto: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {

  isDarkMode = true;
  showScrollTop = false;
  navCompacta = false;
  seccionActiva = '';
  private movimientoReducido = false;
  private cuadroContador = 0;
  private esperaContador = 0;

  readonly datosHero: DatoHero[] = [
    { valor: 3, actual: 0, prefijo: '+', texto: 'años desarrollando software' },
    { valor: 3, actual: 0, prefijo: '', texto: 'empresas de tecnología' },
    { valor: 10, actual: 0, prefijo: '', texto: 'nota final en la UTN' }
  ];

  constructor(private zona: NgZone) {}

  ngOnInit() {
    const temaGuardado = localStorage.getItem('tema');
    if (temaGuardado === 'claro') {
      this.isDarkMode = false;
    }
    this.movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.onWindowScroll();
    this.iniciarContador();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.cuadroContador);
    window.clearTimeout(this.esperaContador);
  }

  /** Cuenta desde 0 hasta cada valor apenas carga la página. */
  private iniciarContador() {
    if (this.movimientoReducido) {
      this.datosHero.forEach((dato) => (dato.actual = dato.valor));
      return;
    }
    const duracion = 1600;
    this.esperaContador = window.setTimeout(() => {
      const inicio = performance.now();
      const paso = (ahora: number) => {
        const t = Math.min(1, (ahora - inicio) / duracion);
        const suavizado = 1 - Math.pow(1 - t, 3);
        this.zona.run(() => {
          this.datosHero.forEach((dato) => (dato.actual = Math.round(dato.valor * suavizado)));
        });
        if (t < 1) {
          this.cuadroContador = requestAnimationFrame(paso);
        }
      };
      this.zona.runOutsideAngular(() => {
        this.cuadroContador = requestAnimationFrame(paso);
      });
    }, 750);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.showScrollTop = scrollPosition > 150;
    this.navCompacta = scrollPosition > 48;
    this.actualizarSeccionActiva(scrollPosition);
    this.desplazarHero(scrollPosition);
  }

  toggleTheme() {
    setTimeout(() => {
      this.isDarkMode = !this.isDarkMode;
      localStorage.setItem('tema', this.isDarkMode ? 'oscuro' : 'claro');
    }, 750);
  }

  openCV() {
    window.open('/assets/cv.pdf', '_blank');
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  private actualizarSeccionActiva(scrollPosition: number) {
    const secciones = ['experience', 'education', 'skills', 'projects'];
    const margen = 160;
    let activa = '';

    secciones.forEach((id) => {
      const elemento = document.getElementById(id);
      if (elemento && elemento.offsetTop - margen <= scrollPosition) {
        activa = id;
      }
    });

    this.seccionActiva = activa;
  }

  private desplazarHero(scrollPosition: number) {
    const hero = document.querySelector('.entrada-hero') as HTMLElement | null;
    if (!hero || this.movimientoReducido) {
      return;
    }
    if (scrollPosition < 8) {
      hero.style.transform = '';
      hero.style.opacity = '';
      return;
    }
    const progreso = Math.min(scrollPosition / 640, 1);
    hero.style.transform = `translateY(${progreso * 40}px)`;
    hero.style.opacity = String(1 - progreso * 0.45);
  }
}
