import { useState } from 'react';
import './TareaFormulario.css';
import { v4 as uuidv4 } from 'uuid';
import type { Tarea } from '../tipos';

interface TareaFormularioProps {
  onSubmit: (tarea: Tarea) => void;
}

function TareaFormulario({ onSubmit }: TareaFormularioProps) {

  const [input, setInput] = useState('');

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  }

  const manejarEnvio = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const tareaNueva: Tarea = {
      id: uuidv4(),
      texto: input,
      completada: false
    }

    onSubmit(tareaNueva);
    setInput('');
  }

  return (
    <form 
      className='tarea-formulario'
      onSubmit={manejarEnvio}>
      <input 
        className='tarea-input'
        type='text'
        placeholder='Escribe una Tarea'
        name='texto'
        value={input}
        onChange={manejarCambio}
      />
      <button className='tarea-boton'>
        Agregar Tarea
      </button>
    </form>
  );
}

export default TareaFormulario;
