import { Component } from '@angular/core';

interface Tecnologia {
  nombre: string;
  /** Archivo de assets/tecnologias, sin extensión. */
  icono?: string;
  /** Clase de Bootstrap Icons, para lo que no tiene logo propio. */
  bi?: string;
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
  /** Vista previa en 16:9 en lugar de 16:10. */
  panoramica?: boolean;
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
    },
    {
      id: 'monkey-kart',
      titulo: 'Monkey Kart 3D',
      subtitulo: 'Isla Turbo',
      categoria: 'Videojuego · Proyecto personal',
      destacado: true,
      panoramica: true,
      descripcion:
        'Juego de carreras de karts en 3D que corre directo en el navegador, inspirado en el Monkey Kart de 2007. Hecho en ' +
        '<b>JavaScript</b> con <b>Three.js</b>, con física de conducción y shaders propios, música y efectos sintetizados y rivales ' +
        'controlados por la computadora. El multijugador comparte una misma simulación determinista entre cliente y servidor.',
      destacados: [
        '5 circuitos y 9 pilotos, cada uno con su poder especial',
        'Copas, carrera rápida, entrenamiento y contrarreloj',
        'Salas online y en red local de hasta 8 jugadores',
        'Derrapes con turbo, rampas, atajos y objetos',
        'Teclado, joystick y pantalla táctil, con cuatro calidades gráficas'
      ],
      tecnologias: [
        { nombre: 'JavaScript', icono: 'javascript' },
        { nombre: 'Three.js', icono: 'threejs' },
        { nombre: 'WebGL 2 · GLSL', bi: 'bi-badge-3d' },
        { nombre: 'Vite', icono: 'vite' },
        { nombre: 'Node.js', icono: 'nodejs' },
        { nombre: 'WebSocket', bi: 'bi-hdd-network' },
        { nombre: 'WebRTC', bi: 'bi-broadcast' },
        { nombre: 'Web Audio', bi: 'bi-soundwave' },
        { nombre: 'Gamepad API', bi: 'bi-controller' },
        { nombre: 'Bob (modelado 3D)', bi: 'bi-box' },
        { nombre: 'Cloudflare D1', bi: 'bi-cloud' },
        { nombre: 'Docker', icono: 'docker' },
        { nombre: 'Playwright', icono: 'playwright' },
        { nombre: 'Claude Code', bi: 'bi-stars' }
      ],
      enlaces: [
        { texto: 'Jugar', url: 'https://claude.ai/artifact/8in99QRR9MkVanYQWUgXXp', icono: 'bi-controller', principal: true }
      ],
      vista: 'https://claude.ai/artifact/8in99QRR9MkVanYQWUgXXp',
      dominio: 'claude.ai/artifact/8in99QRR9MkVanYQWUgXXp',
      imagen: 'assets/proyectos/monkey-kart.jpg',
      altImagen: 'Menú principal de Monkey Kart 3D con un mono manejando un buggy amarillo'
    }
  ];

  readonly principal = this.proyectos[0];
  readonly secundarios = this.proyectos.filter((p) => !p.destacado);
  readonly personal = this.proyectos[this.proyectos.length - 1];
}
