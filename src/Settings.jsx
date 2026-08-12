
import "./Settings.css";
import { useState } from "react";
function Settings() {
  const [name, setName] = useState("Mohammed Anas");
  const [email, setEmail] = useState("anas@gmail.com");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("+91 9876543210");
 
 const handleSave = () => {
  alert("Settings Saved");
  console.log(name);
  console.log(email);
}


  return (
    <div className="settings">

      <div className="settings-header">
        <h1>Settings</h1>
        <button className="save-btn" onClick={handleSave}>Save Changes</button>
      </div>

      <div className="settings-card">

        <h2>Account Settings</h2>

        <label>Full Name</label>
        <input type="text" value={name}  placeholder="Enter your name"  onChange={(e)=>setName(e.target.value)}/>

        <label>Email</label>
        <input type="email" value={email}  onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your email" />

        <label>Password</label>
        <input type="password"   value={password}  onChange={(e)=>setPassword(e.target.value)}placeholder="enter your password" />

        <label>Phone Number</label>
        <input type="tel" value={phone}  onChange={(e)=>setPhone(e.target.value)} placeholder="enter your mobile number" />

      </div>

      <div className="settings-card">

        <h2>Preferences</h2>

        <div className="toggle" >
        
  <span>🌙 Dark Mode</span>
  <input
    type="checkbox"
    
     /> 
</div>

        <div className="toggle">
          <span>🔔 Email Notifications</span>
          <input type="checkbox" />
        </div>

        <div className="toggle">
          <span>🔒 Two-Factor Authentication</span>
          <input type="checkbox" />
        </div>

      </div>

    </div>
  );
}

export default Settings;