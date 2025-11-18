import { useState, useEffect } from 'react';
import '../App.css';
import Testimonio from '../componentes/Testimonoio';
import FormularioTestimonio from '../componentes/FormularioTestimonio';
import type { TestimonioProps } from '../tipos';

interface TestimonioAPI extends TestimonioProps {
  id: number;
  fecha_creacion?: string;
}

function Trabajo1() {
  const [testimonios, setTestimonios] = useState<TestimonioAPI[]>([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const cargarTestimonios = async () => {
    try {
      const respuesta = await fetch('http://localhost:3000/api/testimonios');
      if (respuesta.ok) {
        const datos = await respuesta.json();
        setTestimonios(datos);
      }
    } catch (error) {
      console.error('Error al cargar testimonios:', error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarTestimonios();
  }, []);

  const manejarTestimonioCreado = () => {
    cargarTestimonios();
    setMostrarFormulario(false);
  };

  return (
    <div className='App'>
      <div className='contenedor-principal'>
        <h1>React+Typescript</h1>
        
        <button 
          className='boton-agregar'
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
        >
          {mostrarFormulario ? 'Ocultar Formulario' : 'Agregar Testimonio'}
        </button>

        {mostrarFormulario && (
          <FormularioTestimonio onTestimonioCreado={manejarTestimonioCreado} />
        )}

{cargando ? (
          <p>Cargando testimonios...</p>
        ) : testimonios.length === 0 ? (
          <p>No hay testimonios aún. ¡Sé el primero en agregar uno!</p>
        ) : (
          <>
            {testimonios.map((testimonio) => (
              <Testimonio
                key={testimonio.id}
                nombre={testimonio.nombre}
                pais={testimonio.pais}
                imagen={testimonio.imagen}
                cargo={testimonio.cargo}
                empresa={testimonio.empresa}
                testimonio={testimonio.testimonio}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default Trabajo1
