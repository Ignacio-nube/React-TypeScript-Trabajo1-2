export interface TestimonioProps {
  imagen: string;
  nombre: string;
  pais: string;
  cargo: string;
  empresa: string;
  testimonio: string;
}

// Tipos para el sistema de tareas
export interface Tarea {
  id: string;
  texto: string;
  completada: boolean;
}
