import React from 'react'

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div style={{ position: 'relative', width: '280px' }}>
      <input
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 15px',
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#1e293b'
        }}
      />
    </div>
  )
}

export default SearchBar