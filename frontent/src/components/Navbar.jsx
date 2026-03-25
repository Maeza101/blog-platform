import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (_error) {
        } finally {
            logout();
            navigate('/login');
        }
    };

    return (
        <nav className="navbar">
            <Link to="/" className="brand">DevBlog</Link>

            <div className="nav-links">
                {user ? (
                    <>
                        <Link to="/create">Create Post</Link>
                        <span>Hi, {user.username}</span>
                        <button onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                )}
            </div>
        </nav>
    );
}