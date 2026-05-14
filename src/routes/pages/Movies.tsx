import SearchBar from '@/components/movies/SearchBar'
import MovieList from '@/components/movies/MovieList'
import { Outlet } from 'react-router'

export default function Movies() {
  return (
    <>
      <SearchBar />
      <MovieList />

      <Outlet />
    </>
  )
}
