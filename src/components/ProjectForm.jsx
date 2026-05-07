import React, { useState } from 'react'

const ProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() && description.trim()) {
      onAddProject({ title, description })
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      maxWidth: '600px',
      margin: '0 auto',
      width: '100%'
    }}>
      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 15px',
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#1e293b'
        }}
      />
      <textarea
        placeholder="Project Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 15px',
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#1e293b',
          minHeight: '100px',
          fontFamily: 'inherit'
        }}
      />
      <button type="submit" style={{
        padding: '12px 24px',
        background: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '500',
        width: '100%',
        maxWidth: '200px',
        margin: '0 auto'
      }}>
        + Add Project
      </button>
    </form>
  )
}

export default ProjectForm