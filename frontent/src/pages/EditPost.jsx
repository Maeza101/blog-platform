import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

export default function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        content: '',
        image: null
    });

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const { data } = await api.get(`/posts/${id}`);
                setFormData({
                    title: data.title,
                    subtitle: data.subtitle || '',
                    content: data.content,
                    image: null
                });
            } catch (error) {
                console.error(error);
            }
        };

        fetchPost();
    }, [id]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append('title', formData.title);
        data.append('subtitle', formData.subtitle);
        data.append('content', formData.content);

        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            const response = await api.put(`/posts/${id}`, data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            navigate(`/posts/${response.data._id}`);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="form-page">
            <form className="form-card" onSubmit={handleSubmit}>
                <h2>Edit Blog Post</h2>

                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="subtitle"
                    value={formData.subtitle}
                    onChange={handleChange}
                />

                <textarea
                    name="content"
                    rows="12"
                    value={formData.content}
                    onChange={handleChange}
                    required
                />

                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                />

                <button type="submit">Save Changes</button>
            </form>
        </div>
    );
}