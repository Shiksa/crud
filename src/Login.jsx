import React from "react";
import axiosInstance from "./helper/axiosInstance";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");

  let navigate = useNavigate();

  let handleSubmit = async (e) => {
    try {
      e.preventDefault();
      let payload = {
        username,
        password
      }
      await axiosInstance.post("/user", payload);
      alert("user registered successfully");
      navigate('/details')
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <form action="">
        <fieldset>
          <legend>Log in</legend>
          <input type="text" placeholder="Username" onChange={(e) => {
            setUsername(e.target.value);
          }} /> <br /><br />
          <input type="password" placeholder="Password" onChange={(e) => {
            setPassword(e.target.value);
          }} /><br /><br />
          <button onClick={handleSubmit}> Log In </button>
        </fieldset>
      </form>
    </>
  )
}
export default Login;