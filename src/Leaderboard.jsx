// src/Leaderboard.jsx
import React, { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";

const Leaderboard = () => {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const petsQuery = query(collection(db, "pets"), orderBy("level", "desc"));
        const snapshot = await getDocs(petsQuery);
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setPets(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPets();
  }, []);

  return (
    <div style={leaderboardStyle}>
      <h2 style={{ textAlign: "center", marginBottom: "15px" }}>🏆 Pet Leaderboard</h2>
      <table style={tableStyle}>
        <thead>
          <tr style={theadStyle}>
            <th>Pet</th>
            <th>Owner</th>
            <th>Level</th>
            <th>Hunger</th>
            <th>Happiness</th>
          </tr>
        </thead>
        <tbody>
          {pets.map((pet) => (
            <tr key={pet.id} style={tbodyRowStyle}>
              <td>{pet.type.toUpperCase()}</td>
              <td>{pet.ownerId?.id || "Unknown"}</td>
              <td>{pet.level} {pet.level >= 10 && "🎖️"}</td>
              <td>{pet.hunger}</td>
              <td>{pet.happiness}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Styles
const leaderboardStyle = {
  maxWidth: "550px",
  margin: "30px auto",
  padding: "15px",
  border: "2px solid #FF4500",
  borderRadius: "15px",
  backgroundColor: "#24252A",
  color: "#D0D0D0",
  boxShadow: "0 0 15px rgba(0,0,0,0.6)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const theadStyle = {
  borderBottom: "2px solid #FF4500",
};

const tbodyRowStyle = {
  borderBottom: "1px solid #555",
  textAlign: "center",
};

export default Leaderboard;
