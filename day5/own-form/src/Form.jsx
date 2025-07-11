import React, { useState } from "react";

function Form() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState("male");
  const [subjects, setSubjects] = useState({
    english: true,
    maths: false,
    physics: false,
  });
  const [selectedOption, setSelectedOption] = useState("");
  const [about, setAbout] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ firstName, lastName, email, contact, gender, subjects, resume, selectedOption, about,
    });
  };

  const handleSubjectChange = (sub) => {
    setSubjects((prev) => ({
      ...prev,
      [sub]: !prev[sub],
    }));
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setContact("");
    setGender("male");
    setSubjects({
      english: true,
      maths: false,
      physics: false,
    });
    setResume("");
    setUrl("");
    setSelectedOption("");
    setAbout("");
  };

  return (
    <div className="form-wrapper">
      <h1>React Form</h1><br />
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>First Name*</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter First Name"
            required
          /><br/>
        </div>

        <div className="form-group">
          <label>Last Name*</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter Last Name"
            required
          />
        </div><br/>

        <div className="form-group">
          <label>Email*</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email"
            required
          />
        </div><br/>

        <div className="form-group">
          <label>Contact*</label>
          <input
            type="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Enter Mobile Number"
            required
          />
        </div><br/>

        <div className="form-group">
          <label>Gender*</label>
          <label><input type="radio" name="gender" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} /> Male</label>
          <label><input type="radio" name="gender" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} /> Female</label>
          <label><input type="radio" name="gender" value="other" checked={gender === "other"} onChange={(e) => setGender(e.target.value)} /> Other</label>
        </div><br/>

        <div className="form-group">
          <label>Best Subjects</label>
          <label><input type="checkbox" checked={subjects.english} onChange={() => handleSubjectChange("english")} /> English</label>
          <label><input type="checkbox" checked={subjects.maths} onChange={() => handleSubjectChange("maths")} /> Maths</label>
          <label><input type="checkbox" checked={subjects.physics} onChange={() => handleSubjectChange("physics")} /> Physics</label>
        </div><br/>

        <div className="form-group">
          <label>Select your choice</label>
          <select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            required
          >
            <option value="" disabled>Select your Ans</option>
            <optgroup label="Beginers">
              <option value="1">HTML</option>
              <option value="2">CSS</option>
              <option value="3">JavaScript</option>
            </optgroup>
            <optgroup label="Advance">
              <option value="4">React</option>
              <option value="5">Node</option>
              <option value="6">Express</option>
              <option value="7">MongoDB</option>
            </optgroup>
          </select>
        </div><br/>

        <div className="form-group">
          <label>About</label>
          <textarea
            cols="30"
            rows="5"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="Tell us about yourself"
            required
          ></textarea>
        </div><br/>

        <div className="form-actions">
          <button type="button" onClick={handleReset}>Reset</button>
          <button type="submit">Submit</button>
        </div><br/>
      </form>
    </div>
  );
}

export default Form;