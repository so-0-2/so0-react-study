import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import Modal from '@/components/Modal'

interface MovieDetails {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  Poster: string
  Ratings: Rating[]
  Metascore: string
  imdbRating: string
  imdbVotes: string
  imdbID: string
  Type: string
  DVD: string
  BoxOffice: string
  Production: string
  Website: string
  Response: string
}

export interface Rating {
  Source: string
  Value: string
}

//http://localhost:5173/movies/tt1234
export default function MovieDetails() {
  const { movieId } = useParams()
  const [movieDetail, setMovieDetail] = useState<MovieDetails | null>(null)
  const navigate = useNavigate()
  console.log(movieId)

  useEffect(() => {
    async function fetchMovieDetails() {
      const response = await fetch(
        `https://www.omdbapi.com/?i=${movieId}&apikey=7035c60c`
      )
      const data = await response.json()
      console.log(data)
      setMovieDetail(data)
    }
    fetchMovieDetails()
  }, [movieId])
  return (
    <Modal
      onClose={() =>
        //뒤로가기
        // window.history.back()
        // navigate(-1)
        navigate('/movies')
      }>
      {movieDetail && (
        <>
          <h1 className="text-[60px]">{movieDetail.Title}</h1>
          <img
            src={`https://img.omdbapi.com/?i=${movieId}&apikey=7035c60c&h=1080`}
            alt={movieDetail.Title}
          />
          <p>{movieDetail.Director}</p>
          <p>{movieDetail.Actors}</p>
          <p>{movieDetail.Plot}</p>
          <ul>
            {movieDetail.Ratings.map(rating => {
              return (
                <li
                  key={
                    rating.Source
                  }>{`${rating.Source} : ${rating.Value}`}</li>
              )
            })}
          </ul>
        </>
      )}
    </Modal>
  )
}
