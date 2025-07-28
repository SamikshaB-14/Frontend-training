import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Form = () => {
  const navigate = useNavigate();

  // State to store input values
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    mobileNumber: "",
    college: "",
  });

  // State to track errors
  const [errors, setErrors] = useState({
    name: "",
    address: "",
    mobileNumber: "",
    college: "",
  });

  // State to track Add/Update action
  const [action, setAction] = useState('add');

  // Load saved data from localStorage if available
  // useEffect(() => {
  //   const savedData = JSON.parse(localStorage.getItem("formData"));
  //   if (savedData) {
  //     setFormData(savedData);
  //     setAction("update");
  //   }
  // }, []);

  // to handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // spread operator, will store previous and added data.
      [name]: value,
    });
  };

  // Validate form fields
  const validateForm = () => {
    let formErrors = { name: "", address: "", mobileNumber: "", college: "" };

    if (!formData.name) formErrors.name = "Name should not be empty!";
    if (!formData.address) formErrors.address = "Address should not be empty!";
    if (!formData.mobileNumber || formData.mobileNumber.length !== 10)
      formErrors.mobileNumber = "Invalid mobile number!";
    if (!formData.college) formErrors.college = "College should not be empty!";

    setErrors(formErrors);
    return !formErrors.name && !formErrors.address && !formErrors.mobileNumber && !formErrors.college;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Store form data in local storage
      localStorage.setItem("formData", JSON.stringify(formData));

      // to redirect to profile page
      navigate("/profile");
    }
  };

  // Handle Edit action
  const handleEdit = () => {
    setAction("add");
    setFormData({
      name: "",
      address: "",
      mobileNumber: "",
      college: "",
    });
    localStorage.removeItem("formData");
  };

   return (
    <div className="form-container">
      <h2>Form Validation</h2>
      
      {/* Form start */}
      <form onSubmit={handleSubmit}>
        {/* Name field */}
        <div className="form-group" style={{ marginBottom: "15px" }}>
          <label>Name:  </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
          {errors.name && <p style={{ color: "red", fontSize: "12px" }}>{errors.name}</p>}
        </div>

        {/* Address field */}
        <div className="form-group" style={{ marginBottom: "15px" }}>
          <label>Address:  </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
          />
          {errors.address && <p style={{ color: "red", fontSize: "12px" }}>{errors.address}</p>}
        </div>

        {/* Mobile Number field */}
        <div className="form-group" style={{ marginBottom: "15px" }}>
          <label>Mobile Number:  </label>
          <input
            type="text"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleInputChange}
          />
          {errors.mobileNumber && <p style={{ color: "red", fontSize: "12px" }}>{errors.mobileNumber}</p>}
        </div>

        {/* College field */}
        <div className="form-group" style={{ marginBottom: "15px" }}>
          <label>College:  </label>
          <input
            type="text"
            name="college"
            value={formData.college}
            onChange={handleInputChange}
          />
          {errors.college && <p style={{ color: "red", fontSize: "12px" }}>{errors.college}</p>}
        </div>

        {/* Submit button */}
        <button type="submit">
          {action === "add" ? "Add" : "Edit"}
        </button>
      </form>
      {/* Form end */}

      {/* Extra Edit button (not used in current workflow) */}
      {action === "edit" && (
        <button onClick={handleEdit}>Edit</button>
      )}
    </div>
  );
};

export default Form;
