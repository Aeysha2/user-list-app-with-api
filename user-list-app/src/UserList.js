import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des utilisateurs :", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>👥 Liste des utilisateurs</h1>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li
            key={user.id}
            style={{
              backgroundColor: "#f8f8f8",
              margin: "10px 0",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h2 style={{ margin: 0 }}>{user.name}</h2>
            <p style={{ margin: "5px 0" }}>
              <strong>Email:</strong> {user.email}
            </p>
            <p style={{ margin: "5px 0" }}>
              <strong>Ville:</strong> {user.address.city}
            </p>
            <p style={{ margin: "5px 0" }}>
              <strong>Société:</strong> {user.company.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
