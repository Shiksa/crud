import React, { useEffect, useState } from "react";
import axiosInstance from "./helper/axiosInstance";
import { useNavigate } from "react-router-dom";

const Details = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    async function fetch() {
      try {
        let { data } = await axiosInstance.get("/user");
        setData(data);
      } catch (error) {
        console.log(error);
      }
    }
    fetch()
  }, [])
  let handleDelete = async (id) => {
    await axiosInstance.delete(`/user/${id}`)
    setData(data.filter((item) => item.id != id))
  }
  return (
    <>
      <h1>Details</h1>
      {
        data.map((x) => {
          return (
            <div key={x.id}>
              <h4>{x.username}</h4>
              <h4>{x.password}</h4>
              <button onClick={() => { navigate(`/update/${x.id}`) }}>Update</button>
              <button onClick={() => { handleDelete(x.id) }}>Delete</button>
            </div>
          )
        })
      }
    </>
  )
}
export default Details;