import { Link } from 'react-router-dom';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
    // Generate a mock ID for now since project object doesn't have one in the parent component yet
    // In a real app, project.id would be used
    const projectId = project.id || project.name.toLowerCase().replace(/\s+/g, '-');

    return (
        <Link to={`/project/${projectId}`} className="project-card-link">
            <div className="project-card">
                <h3 className="project-name">{project.name}</h3>
                <div className={`project-status ${project.status.toLowerCase()}`}>
                    {project.status}
                </div>
            </div>
        </Link>
    );
};

export default ProjectCard;
