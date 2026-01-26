import { useState } from 'react'
import './App.css'

function App() {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="portfolio-container">
      <div className="hero-section">
        <div className="hero-content">
          <p className="tagline">Passionate about creating elegant solutions to complex problems</p>
          <h1>Build Digital Solutions That Matter</h1>
          <p className="bio">
            I'm a full stack developer with a passion for clean code and intuitive design. I specialize in creating web applications that are not just functional, but beautiful and user-friendly.
          </p>
          <p className="bio">
            With 5+ years of experience, I've collaborated with diverse teams to bring ideas to life. Whether it's a startup MVP or an enterprise solution, I approach every project with dedication and creativity.
          </p>
          <p className="bio">
            Outside of coding, I'm always learning new technologies, contributing to open-source projects, and staying inspired by the latest design trends.
          </p>
        </div>
        
        <div className="profile-section">
          <div className="profile-image-container">
            {!isEditing && <img src="./src/assets/profile.jpg" alt="Profile" className="profile-image" />}
            {isEditing && <p className="edit-placeholder">Click to upload your photo</p>}
          </div>
          <button className="edit-btn" onClick={() => setIsEditing(!isEditing)}>
            ✏️ Edit Photo
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
