import { useAuth } from "../provider/authProvider";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

const Login = () => {
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });
  const  [errors, setErrors] = useState({username: "", password:""});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError({...UNSAFE_ErrorResponseImpl, [e.target.name]: ""})
  };

  const handleLogin = async () => { // this will send login request to backend
    
    let newErrors = {};

    // Validation
    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    }
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    }

    // If there are errors, update state and return early
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try{ // api call only if validation passes

      const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, form); // requesting my backend server, which will send username and password in request body
      
      setToken(res.data.token); // it will save jwt token in the context
      navigate("/", { replace: true }); // this will redirect or navigate to the home
    
    } catch(error) {
      alert(error.res?.data?.message || "Login failed")
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input name="username" placeholder="username" onChange={handleChange} />
      <br /> <br />
      <input name="password" type="password" placeholder="password" onChange={handleChange} />
      <br /><br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
