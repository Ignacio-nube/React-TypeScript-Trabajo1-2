import { Router } from 'express';
import {
  obtenerTestimonios,
  obtenerTestimonioPorId,
  crearTestimonio,
  actualizarTestimonio,
  eliminarTestimonio
} from '../controladores/testimonios';

const router = Router();

router.get('/', obtenerTestimonios);
router.get('/:id', obtenerTestimonioPorId);
router.post('/', crearTestimonio);
router.put('/:id', actualizarTestimonio);
router.delete('/:id', eliminarTestimonio);

export default router;
