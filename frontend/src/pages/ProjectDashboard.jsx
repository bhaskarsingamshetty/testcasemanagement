import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import './ProjectDashboard.css';

const ProjectDashboard = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [newFile, setNewFile] = useState({ name: '', type: 'Unit' });

    // Mock data - in a real app, fetch this based on 'id'
    useEffect(() => {
        // Simulating fetch
        setProject({
            id: id,
            name: `Project ${id}`, // Placeholder name
            testFiles: [
                { id: 1, name: 'LoginTests.js', type: 'Unit', status: 'Passed' },
                { id: 2, name: 'SignupTests.js', type: 'Unit', status: 'Passed' },
                { id: 3, name: 'UserFlow.js', type: 'Integration', status: 'Failed' },
                { id: 4, name: 'PaymentGateway.js', type: 'Integration', status: 'Pending' },
                { id: 5, name: 'CheckoutE2E.js', type: 'E2E', status: 'Passed' },
                { id: 6, name: 'ProfileUpdate.js', type: 'Unit', status: 'Passed' },
            ]
        });
    }, [id]);

    const handleAddFile = (e) => {
        e.preventDefault();
        const newId = project.testFiles.length + 1;
        const fileToAdd = {
            id: newId,
            name: newFile.name,
            type: newFile.type,
            status: 'Pending' // Default status
        };

        setProject(prev => ({
            ...prev,
            testFiles: [...prev.testFiles, fileToAdd]
        }));

        setShowModal(false);
        setNewFile({ name: '', type: 'Unit' });
        setNewFile({ name: '', type: 'Unit' });
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setNewFile(prev => ({ ...prev, name: file.name }));
        }
    };

    const chartData = React.useMemo(() => {
        if (!project) return [];
        const stats = project.testFiles.reduce((acc, file) => {
            const type = file.type;
            const status = file.status; // 'Passed', 'Failed', 'Pending'
            if (!acc[type]) acc[type] = { name: type, Passed: 0, Failed: 0, Pending: 0 };
            if (acc[type][status] !== undefined) acc[type][status]++;
            return acc;
        }, {});
        return Object.values(stats);
    }, [project]);

    if (!project) return <div className="loading">Loading...</div>;

    // Group files by type
    const filesByType = project.testFiles.reduce((acc, file) => {
        if (!acc[file.type]) acc[file.type] = [];
        acc[file.type].push(file);
        return acc;
    }, {});

    return (
        <div className="project-dashboard">
            <Header user={JSON.parse(localStorage.getItem('user')) || {}} />
            <div className="dashboard-content">
                <div className="project-header">
                    <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
                    <div className="header-content">
                        <h1>{project.name} - Test Cases</h1>
                        <button className="add-file-btn" onClick={() => setShowModal(true)}>+ Add New File</button>
                    </div>
                </div>

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h2>Add New Test File</h2>
                            <form onSubmit={handleAddFile}>
                                <div className="form-group">
                                    <label>File Name (e.g., UserTest.java)</label>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <input
                                            type="text"
                                            value={newFile.name}
                                            onChange={(e) => setNewFile({ ...newFile, name: e.target.value })}
                                            required
                                            placeholder="Enter file name..."
                                            style={{ flex: 1 }}
                                        />
                                        <label className="file-select-label">
                                            Choose File
                                            <input
                                                type="file"
                                                onChange={handleFileSelect}
                                                style={{ display: 'none' }}
                                            />
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Test Type</label>
                                    <select
                                        value={newFile.type}
                                        onChange={(e) => setNewFile({ ...newFile, type: e.target.value })}
                                    >
                                        <option value="Unit">Unit Testing</option>
                                        <option value="Integration">Integration Testing</option>
                                        <option value="E2E">E2E Testing</option>
                                    </select>
                                </div>
                                <div className="modal-actions">
                                    <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="submit-btn">Add File</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="chart-section">
                    <h2 className="section-title">Test Results Overview</h2>
                    <div style={{ width: '100%', height: 350 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                                <YAxis stroke="var(--text-secondary)" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--surface-color)', border: '1px solid #444', color: 'var(--text-primary)' }}
                                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="Passed" fill="var(--accent-green)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Failed" fill="var(--error-color)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Pending" fill="var(--accent-orange)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="test-categories">
                    {Object.keys(filesByType).map(type => (
                        <div key={type} className="category-section">
                            <h2 className="category-title">{type} Testing</h2>
                            <div className="file-list">
                                {filesByType[type].map(file => (
                                    <div key={file.id} className={`file-card status-${file.status.toLowerCase()}`}>
                                        <div className="file-info">
                                            <span className="file-icon">📄</span>
                                            <span className="file-name">{file.name}</span>
                                        </div>
                                        <span className="file-status">{file.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectDashboard;
