import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login(){

const navigate = useNavigate();

const [formData, setFormData] = useState({
  email: "",
  password: ""
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:3000/api/login",
      formData
    );

    localStorage.setItem(
      "token",
      response.data.token
    );

    alert("login successfully");
    navigate("/dashboard");

  } catch (err) {
    console.log(err);
    alert("login failed");
  }
};

return (
  <form onSubmit={handleSubmit}>

    <input
      type="email"
      name="email"
      placeholder="enter your email"
      value={formData.email}
      onChange={handleChange}
    />

    <input
      type="password"
      name="password"
      placeholder="enter your password"
      value={formData.password}
      onChange={handleChange}
    />

    <button type="submit">login</button>

  </form>
);

}

export default Login;