import axios from "axios";
import React, { useEffect, useState } from "react";
import "./UserList.css";
const UserList = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const result = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );

      if (!result.data) {
        throw new Error(`Response status: ${result.status}`);
      }

      setData(result.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="user-list-container">
      <h1>API Checkpoint</h1>
      <ul>
        {data.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
