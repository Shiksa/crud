import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "./helper/axiosInstance";

const Update = () => {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetch() {
      try {
        let { data } = await axiosInstance.get(`/user/${id}`);
        setUsername(data.username);
        setPassword(data.password);
      } catch (error) {
        console.log(error);
      }
    }
    fetch()
  }, [])

  const handleUpdate = async (e) => {
    try {
      e.preventDefault();
      let payload = {
        username,
        password
      };

      await axiosInstance.put(`/user/${id}`, payload); // ✅ Corrected
      alert("Data is successfully updated");
      navigate(`/details`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form action="">
        <fieldset>
          <legend>Update User</legend>
          <input type="text" value={username} placeholder="Username" onChange={(e) => { setUsername(e.target.value) }} /><br /><br />
          <input type="text" value={password} placeholder="Password" onChange={(e) => { setPassword(e.target.value) }} /><br /><br />
          <button onClick={handleUpdate}>Update</button>
        </fieldset>
      </form>
    </>
  )
}
export default Update;