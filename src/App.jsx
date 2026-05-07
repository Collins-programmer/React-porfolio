import React, { useState } from 'react'
import ProjectCard from './components/ProjectCard'
import ProjectForm from './components/ProjectForm'
import SearchBar from './components/SearchBar'
import './App.css'

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'E-commerce Website', description: 'A fully functional online store with cart and checkout' },
    { id: 2, title: 'Weather App', description: 'Shows real-time weather data using API' },
    { id: 3, title: 'Todo List', description: 'Simple task management app with local storage' },
  ])
  const [searchTerm, setSearchTerm] = useState('')

  const addProject = (newProject) => {
    setProjects([...projects, { ...newProject, id: Date.now() }])
  }

  const deleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id))
  }

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container">
      <header>
        <h1>✨ Creative Showcase</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </header>

      <div className="form-wrapper">
        <h2>➕ Add New Project</h2>
        <ProjectForm onAddProject={addProject} />
      </div>

      <div className="projects-section">
        <div className="projects-header">
          <h2>📁 My Projects</h2>
          <span className="project-count">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
          </span>
        </div>
        
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>No projects found 🔍</p>
            <p style={{ fontSize: '14px', marginTop: '8px' }}>Try a different search or add a new project!</p>
          </div>
        ) : (
          <div className="projects-list">
            {filteredProjects.map(project => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onDelete={deleteProject}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App