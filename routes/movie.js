import express from 'express';
import {
  createMovie,
  listMovies,
  getMovie,
  updateMovie,
  deleteMovie,
  getMoviesByName
} from '../controllers/movieController.js';
import { validateMovieBody } from '../middlewares/joi.js';

const router = express.Router();

router.get('/getMovieByName', getMoviesByName);
router.post('/', validateMovieBody,createMovie);
router.get('/', listMovies);
router.get('/:id', getMovie);
router.patch('/:id',validateMovieBody, updateMovie);
router.delete('/:id', deleteMovie);

export default router;
