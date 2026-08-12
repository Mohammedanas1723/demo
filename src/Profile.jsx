import { useState,useRef } from "react";
import "./Profile.css";

function Profile()
   
   {
    const [image, setImage] = useState(null);
      const fileInputRef = useRef(null);
    const handleImage = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  return (
    <div className="profile">
      <img src={image||"[https://via.placeholder.com/120](https://via.placeholder.com/120)"} alt="profile" className="profile-pic"  onClick={()=>document.getElementById("fileInput").click()}/>
   
      <input
  type="file"
  accept="image/*"
  ref={fileInputRef}
  onChange={handleImage}
  
  style={{display:"none"}}
/>
<button className="edit-btn" onClick={()=>fileInputRef.current.click()} >EDIT</button>

      <div className="profile-header">
    

        <div>
          <h1>Mohammed Anas</h1>
          <p>Frontend Developer</p>
        </div>
      </div>

      <div className="profile-details">

        <div className="card">
          <h2>Personal Information</h2>

          <div className="info">
            <p><strong>Name:</strong> Mohammed Anas</p>
            <p><strong>Email:</strong> anas@gmail.com</p>
            <p><strong>Phone:</strong> +91 9876543210</p>
            <p><strong>Location:</strong> Chennai</p>
          </div>
        </div>

        <div className="card">
          <h2>Skills</h2>

          <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Node.js</span>
          </div>
        </div>

        <div className="card">
          <h2>About</h2>

          <p>
            Passionate frontend developer with experience in HTML, CSS,
            JavaScript, and React. Interested in building responsive and
            user-friendly web applications.
          </p>
        </div>

      </div>

      <div className="buttons">
        <button className="edit-btn">Edit Profile</button>
        <button className="save-btn">Save</button>
      </div>

    </div>
  );
}

export default Profile;