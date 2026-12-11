import { useState } from 'react';
import './App.css';

function App() {
  const [isEditing, setIsEditing] = useState(false);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [student, setStudent] = useState({
    name: 'IvyGel Quezada',
    id: '2026-00640',
    course: 'BS Criminology',
    yearLevel: '3rd Year',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container">
      <div className="profile-card">
        
        <div className="profile-pic-container">
          <div className="profile-pic-placeholder">
            {profilePic ? <img src={profilePic} alt="Profile" className="uploaded-pic" /> : '👤'}
          </div>
        </div>

        <div className="profile-info">
          {isEditing ? (
            <div className="edit-form">
              <label>Profile Picture:</label>
              <input type="file" accept="image/*" onChange={handleImageChange} className="file-input" />

              <label>Name:</label>
              <input type="text" name="name" value={student.name} onChange={handleChange} />
              
              <label>Student ID:</label>
              <input type="text" name="id" value={student.id} onChange={handleChange} />
              
              <label>Course:</label>
              <input type="text" name="course" value={student.course} onChange={handleChange} />
              
              <label>Year Level:</label>
              <input type="text" name="yearLevel" value={student.yearLevel} onChange={handleChange} />
            </div>
          ) : (
            <>
              <h2 className="student-name">{student.name}</h2>
              <p className="student-id"><strong>ID:</strong> {student.id}</p>
              
              <hr />

              <p className="detail-item"><strong>Course:</strong> {student.course}</p>
              <p className="detail-item"><strong>Year Level:</strong> {student.yearLevel}</p>
            </>
          )}
        </div>

        <button className={`action-btn ${isEditing ? 'save-btn' : 'edit-btn'}`} onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? '💾 Save Details' : '✏️ Edit Profile'}
        </button>

      </div>
    </div>
  );
}

export default App;