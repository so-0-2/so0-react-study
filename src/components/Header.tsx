import { NavLink } from 'react-router-dom'

const navitgations = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/signin', label: 'SignIn' },
  { to: '/movies', label: 'Movies' },
  { to: '/todos', label: 'Todos' }
]
export default function Header() {
  return (
    <header className="flex gap-2">
      {navitgations.map(nav => (
        <NavLink
          key={nav.to}
          to={nav.to}
          className={({ isActive }) =>
            isActive ? 'font-bold text-red-500' : ''
          }>
          {nav.label}
        </NavLink>
      ))}
    </header>
  )
}
