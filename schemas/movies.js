const z = require('zod')

const movieSchema = z.object({
  title: z.string({
    invalid_type_error: 'Movie title must be a string',
    required_error: 'Movie title is required',
  }),
  year: z.number().int().min(1900).max(2027),
  director: z.string(),
  country: z.string(),
  poster: z.url({
    error: 'Movie poster must be a valid URL',
  }),
  genre: z.array(
    z.enum([
      'Drama',
      'Crime',
      'Action',
      'Biography',
      'History',
      'Adventure',
      'Western',
      'Romance',
      'Sci-Fi',
      'Fantasy',
      'Mystery',
    ]),
    {
      required_error: 'Movie genre is required',
      invalid_type_error: 'Movie genre must be an array of enum Genre',
    },
  ),
})

function validateMovie(input) {
  return movieSchema.safeParse(input)
}

function validatePartialMovie(input) {
  return movieSchema.partial().safeParse(input)
}

module.exports = {
  validateMovie,
  validatePartialMovie,
}
