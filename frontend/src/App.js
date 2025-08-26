import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import NotesList from './pages/NotesList';
import NoteView from './pages/NoteView';
import NoteForm from './components/NoteForm';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <header className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">Notes App</h1>
                        <p className="text-gray-600">Organize your thoughts and ideas</p>
                    </header>
                    <main>
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />

                            <Route path="/notes" element={
                                <ProtectedRoute><NotesList /></ProtectedRoute>
                            } />
                            <Route path="/notes/new" element={
                                <ProtectedRoute><NoteForm /></ProtectedRoute>
                            } />
                            <Route path="/notes/:id" element={
                                <ProtectedRoute><NoteView /></ProtectedRoute>
                            } />
                            <Route path="/notes/:id/edit" element={
                                <ProtectedRoute><NoteForm /></ProtectedRoute>
                            } />

                            <Route path="/" element={<Login />} />
                        </Routes>
                    </main>
                </div>
            </div>
        </Router>
    );
}

export default App;