import { Request, Response } from 'express';
import { conexion } from '../db';
import { Testimonio } from '../tipos/testimonio';
import { ResultSetHeader, RowDataPacket } from 'mysql2';

// Obtener todos los testimonios
export const obtenerTestimonios = async (req: Request, res: Response) => {
  try {
    const [filas] = await conexion.query<RowDataPacket[]>(
      'SELECT * FROM testimonios ORDER BY fecha_creacion DESC'
    );
    res.json(filas);
  } catch (error) {
    console.error('Error al obtener testimonios:', error);
    res.status(500).json({ mensaje: 'Error al obtener testimonios' });
  }
};

// Obtener un testimonio por ID
export const obtenerTestimonioPorId = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const [filas] = await conexion.query<RowDataPacket[]>(
      'SELECT * FROM testimonios WHERE id = ?',
      [id]
    );
    
    if (filas.length === 0) {
      return res.status(404).json({ mensaje: 'Testimonio no encontrado' });
    }
    
    res.json(filas[0]);
  } catch (error) {
    console.error('Error al obtener testimonio:', error);
    res.status(500).json({ mensaje: 'Error al obtener testimonio' });
  }
};

// Crear un nuevo testimonio
export const crearTestimonio = async (req: Request, res: Response) => {
  try {
    const { nombre, pais, imagen, cargo, empresa, testimonio }: Testimonio = req.body;
    
    // Validación
    if (!nombre || !pais || !imagen || !cargo || !empresa || !testimonio) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    
    const [resultado] = await conexion.query<ResultSetHeader>(
      'INSERT INTO testimonios (nombre, pais, imagen, cargo, empresa, testimonio) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, pais, imagen, cargo, empresa, testimonio]
    );
    
    res.status(201).json({
      mensaje: 'Testimonio creado exitosamente',
      id: resultado.insertId
    });
  } catch (error) {
    console.error('Error al crear testimonio:', error);
    res.status(500).json({ mensaje: 'Error al crear testimonio' });
  }
};

// Actualizar un testimonio
export const actualizarTestimonio = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nombre, pais, imagen, cargo, empresa, testimonio }: Testimonio = req.body;
    
    const [resultado] = await conexion.query<ResultSetHeader>(
      'UPDATE testimonios SET nombre = ?, pais = ?, imagen = ?, cargo = ?, empresa = ?, testimonio = ? WHERE id = ?',
      [nombre, pais, imagen, cargo, empresa, testimonio, id]
    );
    
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Testimonio no encontrado' });
    }
    
    res.json({ mensaje: 'Testimonio actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar testimonio:', error);
    res.status(500).json({ mensaje: 'Error al actualizar testimonio' });
  }
};

// Eliminar un testimonio
export const eliminarTestimonio = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [resultado] = await conexion.query<ResultSetHeader>(
      'DELETE FROM testimonios WHERE id = ?',
      [id]
    );
    
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Testimonio no encontrado' });
    }
    
    res.json({ mensaje: 'Testimonio eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar testimonio:', error);
    res.status(500).json({ mensaje: 'Error al eliminar testimonio' });
  }
};
