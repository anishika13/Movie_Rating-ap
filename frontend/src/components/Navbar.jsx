import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '10px', backgroundColor: '#222', color: '#fff' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>🎬 Movie Rating App</Link>
    </nav>
  );
}

export default Navbar;