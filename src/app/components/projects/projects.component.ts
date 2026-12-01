import { Component } from '@angular/core';

interface Tecnologia {
  nombre: string;
  icono: string;
}

interface Enlace {
  texto: string;
  url: string;
  icono: string;
  principal?: boolean;
}

interface Proyecto {
  id: string;
  titulo: string;
  subtitulo?: string;
  categoria: string;
  descripcion: string;
  destacados?: string[];
  tecnologias: Tecnologia[];
  enlaces: Enlace[];
  vista: string;
  dominio: string;
  imagen?: string;
  altImagen?: string;
  destacado?: boolean;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {

  readonly proyectos: Proyecto[] = [
    {
      id: 'nutrisfera',
      titulo: 'Nutrisfera',
      subtitulo: 'SistemaNutri',
      categoria: 'SaaS · Salud',
      destacado: true,
      descripcion:
        'Plataforma SaaS para nutricionistas que centraliza la gestión del consultorio: pacientes, agenda, historia clínica, ' +
        'mediciones, objetivos y planes alimentarios, con un portal propio para cada paciente. Arquitectura multi-tenant ' +
        'con seguridad a nivel de fila en <b>PostgreSQL</b>, suscripciones con <b>Mercado Pago</b> y más de 350 pruebas automatizadas.',
      destacados: [
        'Agenda con vistas de día, semana y mes, turnos y horarios',
        'Historia clínica, mediciones y gráficos de evolución',
        'Planes alimentarios versionados y portal del paciente',
        'Suscripciones con Mercado Pago, webhooks y facturación',
        'Caja, cobros y estadísticas del consultorio'
      ],
      tecnologias: [
        { nombre: 'Next.js', icono: 'nextjs' },
        { nombre: 'React', icono: 'react' },
        { nombre: 'TypeScript', icono: 'typescript' },
        { nombre: 'Supabase', icono: 'supabase' },
        { nombre: 'PostgreSQL', icono: 'postgresql' },
        { nombre: 'Tailwind CSS', icono: 'tailwind' },
        { nombre: 'Mercado Pago', icono: 'mercadopago' },
        { nombre: 'Vitest', icono: 'vitest' }
      ],
      enlaces: [
        { texto: 'Visitar sitio', url: 'https://nutrisfera.vercel.app/', icono: 'bi-arrow-up-right', principal: true },
        { texto: 'Código', url: 'https://github.com/danielgiacinto/SistemaNutri', icono: 'bi-github' }
      ],
      vista: 'https://nutrisfera.vercel.app/',
      dominio: 'nutrisfera.vercel.app',
      imagen: 'assets/proyectos/nutrisfera.jpg',
      altImagen: 'Página de inicio de Nutrisfera con el panel del consultorio'
    },
    {
      id: 'ciriu',
      titulo: 'Ciriú',
      subtitulo: 'Ecommerce',
      categoria: 'Ecommerce · Cliente real',
      descripcion:
        'Tienda online a medida para Ciriú, comercio de Hernando, Córdoba. Gestiona ventas, catálogo y stock, ' +
        'con pagos integrados mediante <b>Mercado Pago</b>. Backend en <b>Java</b> con Spring Boot, frontend en ' +
        '<b>Angular</b> y <b>PostgreSQL</b> como base de datos.',
      tecnologias: [
        { nombre: 'Angular', icono: 'angular' },
        { nombre: 'TypeScript', icono: 'typescript' },
        { nombre: 'Java', icono: 'java' },
        { nombre: 'Spring Boot', icono: 'spring' },
        { nombre: 'PostgreSQL', icono: 'postgresql' },
        { nombre: 'Docker', icono: 'docker' },
        { nombre: 'Bootstrap', icono: 'bootstrap' },
        { nombre: 'Mercado Pago', icono: 'mercadopago' }
      ],
      enlaces: [
        { texto: 'Visitar sitio', url: 'https://ciriu.vercel.app/', icono: 'bi-arrow-up-right', principal: true },
        { texto: 'Código', url: 'https://github.com/danielgiacinto/backEnd-Ciriu', icono: 'bi-github' },
        { texto: 'Video', url: 'https://www.youtube.com/watch?v=CrgORz2ZPo8', icono: 'bi-play-circle' }
      ],
      vista: 'https://ciriu.vercel.app/',
      dominio: 'ciriu.vercel.app',
      imagen: 'assets/proyectos/ciriu.jpg',
      altImagen: 'Página de inicio del ecommerce Ciriú'
    },
    {
      id: 'agroads',
      titulo: 'Script Agroads',
      subtitulo: 'Automatización',
      categoria: 'Automatización · Bot',
      descripcion:
        'Bot que publica maquinaria agrícola en Agroads a partir de un <b>Excel</b> y carpetas de fotos. Controla Chromium con ' +
        '<b>Playwright</b>, permite configurar credenciales, rutas y demoras entre publicaciones, y se distribuye como ' +
        '<b>.exe</b> con PyInstaller para usarlo sin instalar Python.',
      tecnologias: [
        { nombre: 'Python', icono: 'python' },
        { nombre: 'Playwright', icono: 'playwright' },
        { nombre: 'Excel', icono: 'excel' }
      ],
      enlaces: [
        { texto: 'Código', url: 'https://github.com/danielgiacinto/script-agroads', icono: 'bi-github', principal: true }
      ],
      vista: 'https://github.com/danielgiacinto/script-agroads',
      dominio: 'github.com/danielgiacinto/script-agroads'
    }
  ];

  get destacado(): Proyecto {
    return this.proyectos[0];
  }

  get secundarios(): Proyecto[] {
    return this.proyectos.slice(1);
  }
}
