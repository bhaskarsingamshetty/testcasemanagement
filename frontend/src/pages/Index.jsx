import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import './Index.css';

const Index = () => {
    return (
        <div className="landing-page">
            <Header />
            <main className="landing-content">
                <section className="hero">
                    <h1>Master Your Test Cases</h1>
                    <p className="subtitle">
                        Effortlessly manage, track, and optimize your testing workflows.
                        The ultimate tool for QA engineers and developers.
                    </p>
                    <div className="cta-group">
                        <Link to="/signup" className="cta-primary">Get Started</Link>
                        <Link to="/login" className="cta-secondary">Login</Link>
                    </div>
                </section>

                <section className="features">
                    <div className="feature-card">
                        <h2>Organize</h2>
                        <p>Structure your test cases into projects and suites for easy access.</p>
                    </div>
                    <div className="feature-card">
                        <h2>Track</h2>
                        <p>Monitor execution status in real-time with intuitive dashboards.</p>
                    </div>
                    <div className="feature-card">
                        <h2>Analyze</h2>
                        <p>Gain insights with visual charts and detailed reports.</p>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Index;
