import React, { useState } from "react";

const Form = () => {
  // Form state (inputs)
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    mobileNumber: "",
    college: "",
  });

  // Validation error messages
  const [errors, setErrors] = useState({});

  // Form mode: "add" or "update"
  const [action, setAction] = useState("add");

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validate form fields
  const validateForm = () => {
    let formErrors = {};
    if (!formData.name) formErrors.name = "Name is required";
    if (!formData.address) formErrors.address = "Address is required";
    if (!formData.mobileNumber || formData.mobileNumber.length !== 10)
      formErrors.mobileNumber = "Mobile number must be 10 digits";
    if (!formData.college) formErrors.college = "College is required";

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  // Form submit (Add or Update)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setAction("update"); // switch to update mode after valid submission
    }
  };

  // Edit mode - reset form
  const handleEdit = () => {
    setFormData({
      name: "",
      address: "",
      mobileNumber: "",
      college: "",
    });
    setErrors({});
    setAction("add");
  };

  return (
    <div className="form-container">
      <h2>React Form Validation (No Storage)</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name: </label>
          <input name="name" value={formData.name} onChange={handleInputChange} />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Address: </label>
          <input name="address" value={formData.address} onChange={handleInputChange} />
          {errors.address && <p style={{ color: "red" }}>{errors.address}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Mobile: </label>
          <input name="mobileNumber" value={formData.mobileNumber} onChange={handleInputChange} />
          {errors.mobileNumber && <p style={{ color: "red" }}>{errors.mobileNumber}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>College: </label>
          <input name="college" value={formData.college} onChange={handleInputChange} />
          {errors.college && <p style={{ color: "red" }}>{errors.college}</p>}
        </div>

        <button type="submit">{action === "add" ? "Add" : "Update"}</button>
      </form>

      {action === "update" && (
        <div style={{ marginTop: "20px" }}>
          <h3>Submitted Data:</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Address:</strong> {formData.address}</p>
          <p><strong>Mobile:</strong> {formData.mobileNumber}</p>
          <p><strong>College:</strong> {formData.college}</p>

          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
};

export default Form;