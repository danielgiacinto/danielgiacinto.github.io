import { Component } from '@angular/core';

interface Area {
  titulo: string;
  icono: string;
  texto: string;
  tecnologias: string[];
}

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {

  readonly datos = [
    { etiqueta: 'Cursada', valor: '2022 — 2024', icono: 'bi-calendar3' },
    { etiqueta: 'Nota final', valor: '10', icono: 'bi-award' },
    { etiqueta: 'Inglés', valor: 'Intermedio', icono: 'bi-translate' }
  ];

  readonly areas: Area[] = [
    {
      titulo: 'Backend',
      icono: 'bi-hdd-stack',
      texto: 'APIs RESTful con Java y C#, usando Spring Boot con microservicios y ASP.NET Core con Entity Framework.',
      tecnologias: ['Java', 'Spring Boot', 'C#', 'ASP.NET Core']
    },
    {
      titulo: 'Frontend',
      icono: 'bi-window-sidebar',
      texto: 'Aplicaciones web modernas y responsivas con los frameworks más usados de la industria.',
      tecnologias: ['Angular', 'React', 'Vue.js', 'TypeScript']
    },
    {
      titulo: 'Bases de datos',
      icono: 'bi-database',
      texto: 'Diseño, modelado y administración de bases de datos relacionales.',
      tecnologias: ['SQL Server', 'PostgreSQL', 'MySQL']
    },
    {
      titulo: 'Metodologías ágiles',
      icono: 'bi-kanban',
      texto: 'Proyectos en equipo bajo Scrum, con seguimiento y documentación para ganar eficiencia y calidad.',
      tecnologias: ['Scrum', 'Jira', 'Confluence']
    }
  ];

  /** Mueve el foco de luz de la tarjeta siguiendo al puntero. */
  seguir(evento: PointerEvent) {
    const tarjeta = evento.currentTarget as HTMLElement;
    const caja = tarjeta.getBoundingClientRect();
    tarjeta.style.setProperty('--mx', `${evento.clientX - caja.left}px`);
    tarjeta.style.setProperty('--my', `${evento.clientY - caja.top}px`);
  }
}
