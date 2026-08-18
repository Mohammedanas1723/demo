import { useState, useEffect,useRef } from "react";
// import profileImage from "./assets/profile.jpg";
import "./Profile.css";


function Profile() {
 const fileInputRef = useRef(null);
  const [name, setName] = useState("enter user name");
  const [email, setEmail] = useState("enter user email");
  const [phone, setPhone] = useState("enter user number");
  const [location, setLocation] = useState("user loaction"); 
  const [edit, setEdit] = useState(false);
  const [image, setImage] = useState("/profile.jpg");


  // Get saved data when page loads
  useEffect(() => {
    const savedProfile = localStorage.getItem("profile");

    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setImage(profile.image);
      setName(profile.name);
      setEmail(profile.email);
      setPhone(profile.phone);
      setLocation(profile.location);
    }
  }, []);
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        setImage(reader.result);
      };

      reader.readAsDataURL(file);
    }
  };


  // Save profile
  const handleSave = () => {
    const profile = {
      image: image,
      name: name,
      email: email,
      phone: phone,
      location: location,
    };

    localStorage.setItem("profile", JSON.stringify(profile));

    alert("Profile Saved Successfully!");

    setEdit(false);
  };

  return (
    <div className="profile">

      <div className="profile-header">
          <img
        src={image}
        alt="profile"
        className="profile-pic"
        onClick={() => {
          if (edit) {
            fileInputRef.current.click();
          }
        }}
      />

      {/* Hidden file input */}

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImage}
        style={{ display: "none" }}
      />

        <div>
          <h1>{name}</h1>
          <p>Frontend Developer</p>
        </div>
      </div>

      <div className="profile-details">

        <div className="card">
          <h2>Personal Information</h2>

          <div className="info">

            {edit ? (
              <>
                <p>
                  <strong>Name:</strong>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </p>

                <p>
                  <strong>Email:</strong>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </p>

                <p>
                  <strong>Phone:</strong>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </p>

                <p>
                  <strong>Location:</strong>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </p>
              </>
            ) : (
              <>
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Phone:</strong> {phone}</p>
                <p><strong>Location:</strong> {location}</p>
              </>
            )}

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

        <button
          className="edit-btn"
          onClick={() => setEdit(true)}
        >
          Edit Profile
        </button>

        <button
          className="save-btn"
          onClick={handleSave}
        >
          Save
        </button>

      </div>

    </div>
  );
}

export default Profile;