import React from 'react'

const ProjectCard = ({ project, onDelete }) => {
  return (
    <div style={{
      background: '#f8fafc',
      padding: '20px',
      borderRadius: '10px',
      border: '1px solid #e2e8f0'
    }}>
      <h3 style={{
        color: '#1e293b',
        fontSize: '18px',
        fontWeight: '600',
        marginBottom: '8px'
      }}>
        {project.title}
      </h3>
      <p style={{
        color: '#475569',
        fontSize: '14px',
        lineHeight: '1.5',
        marginBottom: '15px'
      }}>
        {project.description}
      </p>
      <button 
        onClick={() => onDelete(project.id)}
        style={{
          padding: '8px 16px',
          background: '#ef4444',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        Delete
      </button>
    </div>
  )
}

export default ProjectCard