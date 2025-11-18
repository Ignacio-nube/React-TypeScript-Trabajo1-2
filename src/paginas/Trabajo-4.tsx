import './Trabajo-4.css';
import ListaDeTareas from '../componentes/ListaDeTareas'
function Trabajo4() {

  return (
    <div className='aplicacion-tareas'>

      <div className='tareas-lista-principal'>
        <h1>Mis Tareas</h1>
        <ListaDeTareas />
      </div>
    </div>
  );
}

export default Trabajo4
