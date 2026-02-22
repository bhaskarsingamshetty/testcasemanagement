import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ProjectCard from '../components/ProjectCard';

import './Dashboard.css';


const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    // Mock Data for Projects
    const projects = [
        { id: 1, name: 'E-commerce Platform', status: 'Ongoing' },
        { id: 2, name: 'Mobile Banking App', status: 'Finished' },
        { id: 3, name: 'CRM Integration', status: 'Ongoing' },
        { id: 4, name: 'Website Redesign', status: 'Finished' },
        { id: 5, name: 'Inventory System', status: 'Ongoing' },
        { id: 6, name: 'Customer Portal', status: 'Ongoing' },
    ];

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, [navigate]);

    if (!user) return null; // or a loading spinner

    return (
        <div className="dashboard-page">
            <Header user={user} />
            <main className="dashboard-content">
                <div className="welcome-banner">
                    <h1>Tasks Dashboard</h1>
                    <p>Welcome back, {user.name || (user.email ? user.email.split('@')[0] : 'User')}</p>
                </div>

                <section className="projects-section">
                    <h2>Your Projects</h2>
                    <div className="projects-grid">
                        {projects.map(project => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </section>


            </main>
        </div>
    );
};

export default Dashboard;
