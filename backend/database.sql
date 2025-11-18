-- Crear base de datos
CREATE DATABASE IF NOT EXISTS testimonios_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE testimonios_db;

-- Crear tabla de testimonios
CREATE TABLE IF NOT EXISTS testimonios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  pais VARCHAR(100) NOT NULL,
  imagen VARCHAR(255) NOT NULL,
  cargo VARCHAR(255) NOT NULL,
  empresa VARCHAR(255) NOT NULL,
  testimonio TEXT NOT NULL,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar datos de ejemplo
INSERT INTO testimonios (nombre, pais, imagen, cargo, empresa, testimonio) VALUES
('Shawn Wang', 'Singapur', 'shawn', 'Ingeniero de Software', 'Amazon', 'Da miedo cambiar de carrera. Solo gané la confianza de que podía programar trabajando a través de los cientos de horas de lecciones gratuitas en freeCodeCamp. Dentro de un año tuve un trabajo de seis cifras como ingeniero de software. freeCodeCamp cambió mi vida.'),
('Sarah Chima', 'Nigeria', 'sarah', 'Ingeniera de Software', 'ChatDesk', 'freeCodeCamp fue la puerta de entrada a mi carrera como desarrollador de software. El plan de estudios bien estructurado llevó mis conocimientos de programación de un nivel de principiante total a un nivel muy seguro. Era todo lo que necesitaba para conseguir mi primer trabajo de desarrollador en una empresa increíble.'),
('Emma Bostian', 'Suecia', 'emma', 'Ingeniera de Software', 'Spotify', 'Siempre he tenido problemas para aprender JavaScript. He tomado muchos cursos, pero el curso de freeCodeCamp fue el que se quedó. Estudiar JavaScript, así como estructuras de datos y algoritmos en freeCodeCamp me dio las habilidades y la confianza que necesitaba para conseguir el trabajo de mis sueños como ingeniero de software en Spotify.');
