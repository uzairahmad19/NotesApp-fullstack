import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

const NotesList = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const response = await api.get('/notes');
                setNotes(response.data);
            } catch (error) {
                console.error('Failed to fetch notes', error);
            } finally {
                setLoading(false);
            }
        };
        fetchNotes();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            try {
                await api.delete(`/notes/${id}`);
                setNotes(notes.filter(note => note.id !== id));
            } catch (error) {
                console.error('Failed to delete note', error);
            }
        }
    };
    
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">My Notes</h2>
                <div className="flex gap-3">
                    <Link 
                        to="/notes/new" 
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Note
                    </Link>
                    <button 
                        onClick={handleLogout}
                        className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition duration-200"
                    >
                        Logout
                    </button>
                </div>
            </div>
            
            {notes.length === 0 ? (
                <div className="text-center py-12">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No notes yet</h3>
                    <p className="text-gray-600 mb-4">Get started by creating your first note</p>
                    <Link 
                        to="/notes/new" 
                        className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Create Your First Note
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {notes.map(note => (
                        <div key={note.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <Link 
                                        to={`/notes/${note.id}`}
                                        className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition duration-200"
                                    >
                                        {note.title}
                                    </Link>
                                    <p className="text-gray-600 mt-1 line-clamp-2">
                                        {note.content?.substring(0, 100)}
                                        {note.content?.length > 100 && '...'}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-2">
                                        {new Date(note.updatedAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="flex gap-2 ml-4">
                                    <button 
                                        onClick={() => navigate(`/notes/${note.id}/edit`)}
                                        className="text-blue-600 hover:text-blue-800 p-1 rounded transition duration-200"
                                        title="Edit note"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(note.id)}
                                        className="text-red-600 hover:text-red-800 p-1 rounded transition duration-200"
                                        title="Delete note"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default NotesList;