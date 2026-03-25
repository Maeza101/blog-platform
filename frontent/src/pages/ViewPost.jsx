import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function ViewPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [post, setPost] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const { data } = await api.get(`/posts/${id}`);
                setPost(data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchPost();
    }, [id]);

    const handleDelete = async () => {
        try {
            await api.delete(`/posts/${id}`);
            navigate('/');
        } catch (error) {
            console.error(error);
        }
    };

    if (!post) return <p className="center">Loading...</p>;

    return (
        <div className="container article">
            {post.imageUrl && (
                <img src={post.imageUrl} alt={post.title} className="hero-image" />
            )}
            <h1>{post.title}</h1>
            <h3>{post.subtitle}</h3>
            <p className="meta">By {post.author?.username}</p>
            <div className="content">{post.content}</div>

            {user?.id === post.author?._id && (
                <div className="card-actions">
                    <Link to={`/edit/${post._id}`}>Edit</Link>
                    <button onClick={handleDelete}>Delete</button>
                </div>
            )}
        </div>
    );
}