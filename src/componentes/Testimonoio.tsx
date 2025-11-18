import type { TestimonioProps } from '../tipos';
import '../hojas-de-estilo/Testimonio.css';

function Testimonio(props: TestimonioProps) {
  const obtenerRutaImagen = (nombreImagen: string) => {
    const imagenesEjemplo = ['emma', 'sarah', 'shawn'];
    if (imagenesEjemplo.includes(nombreImagen)) {
      return import.meta.env.BASE_URL + 'imagenes/testimonio-' + nombreImagen + '.png';
    }
    return import.meta.env.BASE_URL + 'imagenes/usuario.png';
  };

  return (
    <div className='contenedor-testimonio'>
      <img 
        className='imagen-testimonio'
        src={obtenerRutaImagen(props.imagen)}
        alt={'Foto de ' + props.nombre}/>
      <div className='contenedor-texto-testimonio'>
        <p className='nombre-testimonio'>
          <strong>{props.nombre}</strong> en {props.pais}
        </p>
        <p className='cargo-testimonio'>
          {props.cargo} en <strong>{props.empresa}</strong>
        </p>
        <p className='texto-testimonio'>"{props.testimonio}"</p>
      </div>
    </div>
  );
}

export default Testimonio;