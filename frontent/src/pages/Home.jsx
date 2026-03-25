import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const { data } = await api.get('/posts');
                setPosts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) return <p className="center">Loading posts...</p>;

    return (
        <div className="container">
            <h1>Latest Developer Articles</h1>

            <div className="grid">
                {posts.map((post) => (
                    <div className="card" key={post._id}>
                        {post.imageUrl && (
                            <img src={post.imageUrl} alt={post.title} className="card-image" />
                        )}

                        <h2>{post.title}</h2>
                        <p className="subtitle">{post.subtitle}</p>
                        <p className="meta">By {post.author?.username}</p>
                        <p>
                            {post.content.length > 140
                                ? `${post.content.slice(0, 140)}...`
                                : post.content}
                        </p>

                        <div className="card-actions">
                            <Link to={`/posts/${post._id}`}>Read More</Link>
                            {user?.id === post.author?._id && <Link to={`/edit/${post._id}`}>Edit</Link>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}