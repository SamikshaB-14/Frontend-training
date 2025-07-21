import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook

function BookmarkForm({ createBookmark }) {
    const [title, setTitle] = useState('');
    const navigate = useNavigate(); // Use the navigate hook for routing

    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();
        const newBookmark = { title };
        createBookmark(newBookmark); // Dispatch the action to create the bookmark
        navigate('/'); // Navigate to the homepage after creation
    };

    return (
        <div>
            <h2>Create Bookmark</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter bookmark title"
                />
                <button type="submit">Add Bookmark</button>
            </form>
        </div>
    );
}

export default BookmarkForm;
