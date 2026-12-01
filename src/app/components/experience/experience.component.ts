import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';

interface Experiencia {
  id: string;
  puesto: string;
  empresa: string;
  ubicacion: string;
  periodo: string;
  duracion: string;
  logo?: string;
  icono?: string;
  claseLogo: string;
  actual?: boolean;
  items: string[];
  tecnologias: string[];
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent implements AfterViewInit, OnDestroy {

  @ViewChild('linea') lineaRef!: ElementRef<HTMLElement>;

  readonly limite = 5;
  expandedExperiences: { [key: string]: boolean } = {};

  readonly experiencias: Experiencia[] = [
    {
      id: 'cuos',
      puesto: 'Full Stack Developer',
      empresa: 'CUOS Software',
      ubicacion: 'Córdoba, Argentina',
      periodo: 'Junio 2025 — Actualidad',
      duracion: 'Actual',
      logo: 'assets/cuos_logo.jpg',
      claseLogo: 'logo-cuos',
      actual: true,
      items: [
        'Desarrollo y mantenimiento de aplicaciones web empresariales con <b>.NET</b>, <b>C#</b>, <b>Angular</b> y <b>Vue.js</b>, corrigiendo errores y creando nuevos componentes y funcionalidades.',
        'Desarrollo de servicios backend y APIs RESTful con <b>Java</b> y <b>Spring Boot</b>.',
        'Gestión de consultas SQL, Triggers y Procedures en bases de datos <b>Oracle</b>.',
        'Consumo e integración de <b>APIs RESTful</b>, con pruebas y validaciones en <b>Postman</b>.',
        'Desarrollo de varios proyectos en simultáneo con distintos lenguajes y frameworks.'
      ],
      tecnologias: ['C#', '.NET', 'Java', 'Spring Boot', 'Angular', 'Vue.js', 'Oracle', 'Postman']
    },
    {
      id: 'epam',
      puesto: 'Analista Tester QA',
      empresa: 'EPAM Systems & Claro',
      ubicacion: 'Córdoba, Argentina',
      periodo: 'Noviembre 2024 — Junio 2025',
      duracion: '8 meses',
      logo: 'assets/epam_systems_logo.jpg',
      claseLogo: 'logo-epam',
      items: [
        'Gestioné implementaciones en entornos de prueba y producción, garantizando la estabilidad del sistema.',
        'Diseñé y ejecuté casos de prueba exhaustivos sobre bases de datos utilizando <b>Jira</b>.',
        'Analicé y resolví errores de código de manera eficiente en procesos de control de fraude.',
        'Realicé la migración de procesos en <b>Java</b> y usé <b>Bitbucket</b> como control de versiones.',
        'Gestioné bases de datos, definí y ejecuté consultas en <b>SQL</b>.',
        'Ejecuté procesos automatizados a través de <b>Jenkins</b>.',
        'Documenté evidencias y hallazgos en <b>Confluence</b>.',
        'Realicé controles de posproducción para asegurar la estabilidad del sistema.',
        'Utilicé <b>Postman</b> para verificar las respuestas de la API.'
      ],
      tecnologias: ['Java', 'SQL', 'Jira', 'Jenkins', 'Bitbucket', 'Confluence', 'Postman']
    },
    {
      id: 'vates',
      puesto: 'Desarrollador de Software .NET',
      empresa: 'Vates',
      ubicacion: 'Córdoba, Argentina',
      periodo: 'Septiembre 2023 — Octubre 2024',
      duracion: '1 año y 2 meses',
      logo: 'assets/vates_logo.jpg',
      claseLogo: 'logo-vates',
      items: [
        'Diseñé y desarrollé soluciones de software utilizando <b>C# .NET 7.0</b>.',
        'Implementé servicios RESTful con <b>ASP.NET Core</b> y documenté la API con <b>Swagger</b>.',
        'Implementé <b>Entity Framework</b> con los enfoques Database First y Code First para el modelado y acceso a datos.',
        'Utilicé <b>LINQ</b> para optimizar consultas y manipular datos de forma eficiente.',
        'Apliqué el patrón <b>CQRS</b> para segregar responsabilidades y lograr un código más mantenible.',
        'Establecí y mantuve conexiones con bases de datos <b>SQL Server</b>.',
        'Utilicé <b>Git</b> para el control de versiones y la colaboración en equipo.',
        'Utilicé <b>Postman</b> para verificar las respuestas de la API.'
      ],
      tecnologias: ['C#', '.NET 7', 'ASP.NET Core', 'Entity Framework', 'LINQ', 'SQL Server', 'Swagger', 'CQRS']
    },
    {
      id: 'toti',
      puesto: 'Community Manager',
      empresa: 'Toti Conti S.A.',
      ubicacion: 'Hernando, Córdoba',
      periodo: 'Julio 2021 — Enero 2023',
      duracion: '1 año y 7 meses',
      logo: 'assets/toti_conti_logo.png',
      claseLogo: 'logo-toti',
      items: [
        'Diseño y creación de piezas gráficas para redes sociales, promocionando la marca y sus productos.',
        'Uso de herramientas como <b>Photoshop</b> y <b>Canva</b> para las publicaciones.'
      ],
      tecnologias: ['Photoshop', 'Canva']
    },
    {
      id: 'baiocco',
      puesto: 'Mantenimiento de Software y Hardware',
      empresa: 'Baiocco Menardi',
      ubicacion: 'Hernando, Córdoba',
      periodo: 'Agosto 2019 — Agosto 2020',
      duracion: '1 año',
      icono: 'bi-tools',
      claseLogo: 'logo-baiocco',
      items: [
        'Mantenimiento, limpieza, instalación de programas y optimización de software en diversos dispositivos.',
        'Prestación de servicios a domicilio y atención al cliente.'
      ],
      tecnologias: ['Soporte técnico', 'Hardware']
    }
  ];

  private cuadro = 0;
  private reducido = false;
  private observador?: IntersectionObserver;
  private quitarEscuchas?: () => void;

  constructor(private zona: NgZone) {}

  ngAfterViewInit() {
    this.reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const linea = this.lineaRef.nativeElement;
    const hitos = Array.from(linea.querySelectorAll<HTMLElement>('.hito'));

    if (this.reducido || typeof IntersectionObserver === 'undefined') {
      linea.style.setProperty('--avance', '1');
      hitos.forEach((hito) => hito.classList.add('visible', 'encendido'));
      return;
    }

    linea.classList.add('animada');

    this.observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          this.observador?.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -10% 0px' });
    hitos.forEach((hito) => this.observador?.observe(hito));

    this.zona.runOutsideAngular(() => {
      const programar = () => {
        cancelAnimationFrame(this.cuadro);
        this.cuadro = requestAnimationFrame(() => this.actualizar());
      };
      window.addEventListener('scroll', programar, { passive: true });
      window.addEventListener('resize', programar);
      this.quitarEscuchas = () => {
        window.removeEventListener('scroll', programar);
        window.removeEventListener('resize', programar);
      };
      this.actualizar();
    });
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.cuadro);
    this.quitarEscuchas?.();
    this.observador?.disconnect();
  }

  toggleExperience(id: string) {
    this.expandedExperiences[id] = !this.expandedExperiences[id];
    // La altura cambia: recalcular la línea en el próximo cuadro.
    requestAnimationFrame(() => this.actualizar());
  }

  isExpanded(id: string): boolean {
    return this.expandedExperiences[id] || false;
  }

  itemsVisibles(exp: Experiencia): string[] {
    return this.isExpanded(exp.id) ? exp.items : exp.items.slice(0, this.limite);
  }

  /** Pinta la línea según el scroll y enciende cada hito al alcanzarlo. */
  private actualizar() {
    const linea = this.lineaRef?.nativeElement;
    if (!linea || this.reducido) {
      return;
    }
    const riel = linea.querySelector<HTMLElement>('.linea-riel');
    if (!riel) {
      return;
    }
    const disparador = window.innerHeight * 0.6;
    const rect = riel.getBoundingClientRect();
    const avance = Math.max(0, Math.min(1, (disparador - rect.top) / Math.max(rect.height, 1)));
    linea.style.setProperty('--avance', avance.toFixed(4));

    linea.querySelectorAll<HTMLElement>('.hito').forEach((hito) => {
      const punto = hito.querySelector<HTMLElement>('.hito-punto');
      if (!punto) {
        return;
      }
      const caja = punto.getBoundingClientRect();
      hito.classList.toggle('encendido', caja.top + caja.height / 2 <= disparador + 2);
    });
  }
}
