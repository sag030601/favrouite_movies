import { Op } from "sequelize";
import db from "../models/index.js";
const { Movies } = db;

export const createMovie = async (req, res) => {
  try {
    const data = req.validatedBody;
    const movie = await Movies.create(data);

    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const getMoviesByName = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res
        .status(400)
        .json({ message: "Please provide a movie name to filter." });
    }

    // Find movies with name containing the query (case-insensitive)
    const movies = await Movies.findAll({
      where: {
        name: {
          [Op.iLike]: `%${name}%`, // PostgreSQL: case-insensitive LIKE
        },
      },
    });

    if (movies.length === 0) {
      return res
        .status(404)
        .json({ message: "No movies or TV shows found matching that name." });
    }

    res.status(200).json({
      message: `Found ${movies.length} result(s).`,
      data: movies,
    });
  } catch (error) {
    console.error("Error filtering movies by name:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const listMovies = async (req, res) => {
  try {
    // Pagination params
    const page = parseInt(req.query.page, 10) || 1;
    const size = parseInt(req.query.size, 10) || 10;
    const limit = size;
    const offset = (page - 1) * size;

    const result = await Movies.findAndCountAll({
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    const totalItems = result.count;
    const totalPages = Math.ceil(totalItems / size);
    const currentPage = page;

    res.json({
      totalItems,
      totalPages,
      currentPage,
      movies: result.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movies.findByPk(id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movies.findByPk(id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    const data = req.validatedBody;
    await movie.update(data);
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movies.findByPk(id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    await movie.destroy();
    res.json({ message: "Movie deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
