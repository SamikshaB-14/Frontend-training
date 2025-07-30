import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [formData, setFormData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("formData"));
    if (savedData) {
      setFormData(savedData);
    }
  }, []);

  if (!formData) {
    return <h2>No profile data found. Please register first.</h2>;
  }

  const handleEdit = () => {
    localStorage.removeItem("formData"); // to remove data 
    navigate("/register");
  };

  return (
    <div>
      <h2>Profile</h2>
      <p><strong>Name:</strong> {formData.name}</p>
      <p><strong>Address:</strong> {formData.address}</p>
      <p><strong>Mobile Number:</strong> {formData.mobileNumber}</p>
      <p><strong>College:</strong> {formData.college}</p>
      <button onClick={handleEdit}>Edit</button>
    </div>
  );
};

export default Profile;
