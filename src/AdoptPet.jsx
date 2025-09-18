// src/AdoptPet.jsx
import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const AdoptPet = ({ onAdopt }) => {
  const [username, setUsername] = useState("");
  const [petType, setPetType] = useState("doge");

  const handleAdopt = async () => {
    if (!username) {
      alert("Please enter your username!");
      return;
    }

    try {
      // Create user
      const userRef = await addDoc(collection(db, "users"), {
        username,
        createdAt: serverTimestamp(),
        pets: []
      });

      // Create pet linked to user
      const petRef = await addDoc(collection(db, "pets"), {
        name: "",
        type: petType,
        level: 1,
        hunger: 1,
        happiness: 1,
        ownerId: userRef
      });

      alert(`Congrats ${username}! Your ${petType} pet has been adopted! 🎉`);

      // Call the parent callback to show the PetCard
   // After creating pet in Firestore
if (onAdopt) {
  onAdopt(
    {
      type: petType,
      level: 1,
      hunger: 100,
      happiness: 100
    },
    username,
    petRef.id // pass the Firestore pet document ID
  );
}

    } catch (error) {
      console.error("Error adopting pet:", error);
      alert("Error adopting pet. Check console.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Adopt Your Pet 🐾</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: "10px", fontSize: "16px", marginRight: "10px" }}
      />
      <select
        value={petType}
        onChange={(e) => setPetType(e.target.value)}
        style={{ padding: "10px", fontSize: "16px", marginRight: "10px" }}
      >
        <option value="doge">Doge</option>
        <option value="frog">Frog</option>
        <option value="cat">Cat</option>
        <option value="alien">Alien</option>
      </select>
      <button
        onClick={handleAdopt}
        style={{
          padding: "12px 25px",
          fontSize: "16px",
          borderRadius: "10px",
          cursor: "pointer",
          backgroundColor: "#C1093E",
          color: "#fff",
          border: "none"
        }}
      >
        Adopt Pet
      </button>
    </div>
  );
};

export default AdoptPet;
