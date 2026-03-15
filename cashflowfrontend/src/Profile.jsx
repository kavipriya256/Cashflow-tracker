import React, { useState, useRef, useEffect } from 'react';

function Profile() {

  const username = localStorage.getItem("username");
  const userId = localStorage.getItem("userId");

  const [image, setImage] = useState(null);
  const [email, setEmail] = useState("");
  const [transactions, setTransactions] = useState(0);

  const fileInputRef = useRef(null);

  useEffect(() => {

    // Fetch profile picture + email
    fetch(`http://localhost:8080/user/getProfilePic?userid=${userId}`)
      .then(res => res.json())
      .then(data => {
        if (data.profilePic && data.profilePic !== "null") {
          setImage(data.profilePic);
        }
        setEmail(data.email);
      })
      .catch(err => console.error(err));

    // Fetch transaction count
    fetch(`http://localhost:8080/fin/count?userid=${userId}`)
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(err => console.error(err));

  }, [userId]);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const base64Image = reader.result;

      fetch(`http://localhost:8080/user/uploadProfilePic?userid=${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Image })
      })
      .then(res => res.text())
      .then(() => setImage(base64Image))
      .catch(err => console.error(err));
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="text-center mt-5">

      <h3>Hey {username}! Welcome to Cashflow Tracker</h3>

      <div className="mt-4">
        <img
          src={image || "src/assets/default.avif"}
          alt="Profile"
          onClick={handleImageClick}
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover",
            cursor: "pointer"
          }}
        />
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      {/* Profile Information */}
      <div className="mt-4">
        <p><b>Username:</b> {username}</p>
        <p><b>Email:</b> {email || "Not available"}</p>
        <p><b>Transactions Recorded:</b> {transactions}</p>
      </div>

    </div>
  );
}

export default Profile;