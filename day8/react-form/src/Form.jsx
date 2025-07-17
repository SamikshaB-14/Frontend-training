import React , { useState, useEffect, useRef } from "react";

// Key used to save/retrieve form data from local storage 
const LOCAL_STORAGE_KEY = "submittedFormData";

const Form = () => {
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        mobileNumber: "",
        college: "",
    });

    const [errors, setErrors] = useState({}); // errors to be handle

    const [submittedData, setSubmittedData] = useState(null); // to store submitted data, getting from local storage

    const [action, setAction] = useState("add"); // to look for add or update action

    const nameInputRef = useRef(null); // ref for focusing the first field

    // to focus on name input on load and after edit
    useEffect(() => {
        if(nameInputRef.current) {
            nameInputRef.current.focus();
        }
    }, [action]);

    // useEffect(() => {
    //     if(action === "update") {
    //         console.log("Submitted data: ", formData);
    //     }
    // }, [action, formData]);

    // Handles all input field changes and updates formData
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Validates the form and sets error messages if invalid
    const validateForm = () => {
        const formErrors = {};
        if(!formData.name.trim()) formErrors.name = "Name is required";
        if(!formData.address.trim()) formErrors.address = "Address is required";
        if(!formData.mobileNumber || formData.mobileNumber.length !== 10) formErrors.mobileNumber = "Mobile number must be 10 digits";
        if(!formData.college.trim()) formErrors.college = "college is required";

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0; // Returns true if no errors
    };

    // Handles form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if(validateForm()) {
          setSubmittedData(formData); // Store submitted data for display
          setAction("update"); // Switch to update mode
        }
    }

    const handleEdit = () => {
        setFormData({
            name:"",
            address: "",
            mobileNumber: "",
            college: "",
        });
        setErrors({});
        setAction("add");
    };

    return (
        <div>
            <h2>React form validation</h2>
            <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "10px" }}>
            <label>Name: </label>
            <input
              ref={nameInputRef}
              name="name"
              value={formData.name}
              onChange={handleInputChange}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Address: </label>
          <input
            name="address"
            value={formData.address}
            onChange={handleInputChange}
          />
          {errors.address && <p style={{ color: "red" }}>{errors.address}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Mobile: </label>
          <input
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleInputChange}
          />
          {errors.mobileNumber && (
            <p style={{ color: "red" }}>{errors.mobileNumber}</p>
          )}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>College: </label>
          <input
            name="college"
            value={formData.college}
            onChange={handleInputChange}
          />
          {errors.college && <p style={{ color: "red" }}>{errors.college}</p>}
        </div>

        <button type="submit">{action === "add" ? "Add" : "Update"}</button>
      </form>

      {submittedData && (
        <div style={{ marginTop: "20px" }}>
          <h3>Data:</h3>
          <p>
            <label style={{ fontWeight: "bold" }}>Name:</label> {submittedData.name}
          </p>
          <p>
            <label style={{ fontWeight: "bold" }}>Address:</label> {submittedData.address}
          </p>
          <p>
            <label style={{ fontWeight: "bold" }}>Mobile:</label> {submittedData.mobileNumber}
          </p>
          <p>
            <label style={{ fontWeight: "bold" }}>College:</label> {submittedData.college}
          </p>

          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
        </div>
    )
}

export default Form;