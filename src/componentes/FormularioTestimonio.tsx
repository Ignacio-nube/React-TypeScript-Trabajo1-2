import { useState } from 'react';
import type { TestimonioProps } from '../tipos';
import './FormularioTestimonio.css';

interface FormularioTestimonioProps {
  onTestimonioCreado: () => void;
}

function FormularioTestimonio({ onTestimonioCreado }: FormularioTestimonioProps) {
  const [formulario, setFormulario] = useState<Omit<TestimonioProps, 'imagen'> & { imagen: string }>({
    nombre: '',
    pais: '',
    imagen: '',
    cargo: '',
    empresa: '',
    testimonio: ''
  });

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('');

    // Agregar imagen por defecto 'usuario' para nuevos testimonios
    const datosTestimonio = {
      ...formulario,
      imagen: 'usuario'
    };

    try {
      const respuesta = await fetch('http://localhost:3000/api/testimonios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(datosTestimonio)
      });

      if (respuesta.ok) {
        setMensaje('¡Testimonio creado exitosamente!');
        setFormulario({
          nombre: '',
          pais: '',
          imagen: '',
          cargo: '',
          empresa: '',
          testimonio: ''
        });
        onTestimonioCreado();
      } else {
        setMensaje('Error al crear el testimonio');
      }
    } catch (error) {
      console.error('Error:', error);
      setMensaje('Error de conexión con el servidor');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className='formulario-contenedor'>
      <h2>Agregar Nuevo Testimonio</h2>
      <form onSubmit={manejarEnvio} className='formulario-testimonio'>
        <div className='campo-formulario'>
          <label htmlFor='nombre'>Nombre:</label>
          <input
            type='text'
            id='nombre'
            name='nombre'
            value={formulario.nombre}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className='campo-formulario'>
          <label htmlFor='pais'>País:</label>
          <input
            type='text'
            id='pais'
            name='pais'
            value={formulario.pais}
            onChange={manejarCambio}
            required
          />
        </div>



        <div className='campo-formulario'>
          <label htmlFor='cargo'>Cargo:</label>
          <input
            type='text'
            id='cargo'
            name='cargo'
            value={formulario.cargo}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className='campo-formulario'>
          <label htmlFor='empresa'>Empresa:</label>
          <input
            type='text'
            id='empresa'
            name='empresa'
            value={formulario.empresa}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className='campo-formulario'>
          <label htmlFor='testimonio'>Testimonio:</label>
          <textarea
            id='testimonio'
            name='testimonio'
            value={formulario.testimonio}
            onChange={manejarCambio}
            rows={5}
            required
          />
        </div>

        <button type='submit' disabled={cargando} className='boton-enviar'>
          {cargando ? 'Enviando...' : 'Agregar Testimonio'}
        </button>

        {mensaje && <p className={mensaje.includes('Error') ? 'mensaje-error' : 'mensaje-exito'}>{mensaje}</p>}
      </form>
    </div>
  );
}

export default FormularioTestimonio;
