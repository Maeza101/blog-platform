import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function CreatePost() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        content: '',
        image: null
    });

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

        const response = await api.post('/posts', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });

        navigate(`/posts/${response.data._id}`);
    };

    return (
        <div className="form-page">
            <form className="form-card" onSubmit={handleSubmit}>
                <h2>Create Blog Post</h2>

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="subtitle"
                    placeholder="Subtitle"
                    value={formData.subtitle}
                    onChange={handleChange}
                />

                <textarea
                    name="content"
                    rows="12"
                    placeholder="Write your article here..."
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

                <button type="submit">Publish</button>
            </form>
        </div>
    );
}