import { NavLink } from 'react-router-dom'

// Static website: all links are always shown.
// (Next update: show Log in / Register when logged out, the other links and Log out when logged in.)
export default function Navbar() {
  return (
    <header className="nav">
      <span className="brand">ShopEasy</span>
      <nav>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/addresses">Addresses</NavLink>
        <NavLink to="/style">Size &amp; beauty</NavLink>
        <NavLink to="/preferences">Preferences</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/login">Log in</NavLink>
        <NavLink to="/register">Register</NavLink>
      </nav>
    </header>
  )
}
