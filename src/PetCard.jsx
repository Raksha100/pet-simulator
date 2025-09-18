// src/PetCard.jsx
import React, { useState, useEffect } from "react";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

const PetCard = ({ pet, owner, petId }) => {
  const [level, setLevel] = useState(pet.level);
  const [hunger, setHunger] = useState(pet.hunger);
  const [happiness, setHappiness] = useState(pet.happiness);
  const [type, setType] = useState(pet.type);

  // Fetch latest pet data from Firestore on mount
  useEffect(() => {
    const fetchPet = async () => {
      try {
        const petRef = doc(db, "pets", petId);
        const petSnap = await getDoc(petRef);
        if (petSnap.exists()) {
          const data = petSnap.data();
          setLevel(data.level);
          setHunger(data.hunger);
          setHappiness(data.happiness);
          setType(data.type);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchPet();
  }, [petId]);

  // Auto-decrease hunger/happiness every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newHunger = Math.max(hunger - 5, 0);
      const newHappiness = Math.max(happiness - 5, 0);
      setHunger(newHunger);
      setHappiness(newHappiness);

      updateDoc(doc(db, "pets", petId), {
        hunger: newHunger,
        happiness: newHappiness,
      }).catch((err) => console.error(err));
    }, 60000);

    return () => clearInterval(interval);
  }, [hunger, happiness, petId]);

  const updatePet = async (updates) => {
    try {
      await updateDoc(doc(db, "pets", petId), updates);
      if (updates.hunger !== undefined) setHunger(updates.hunger);
      if (updates.happiness !== undefined) setHappiness(updates.happiness);
      if (updates.level !== undefined) setLevel(updates.level);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFeed = () => updatePet({ hunger: Math.min(hunger + 10, 100) });
  const handlePlay = () => updatePet({ happiness: Math.min(happiness + 10, 100) });
  const handleTrain = () => updatePet({ level: level + 1 });

  const progressStyle = (value) => ({
    width: `${value}%`,
    height: "12px",
    borderRadius: "6px",
    background: "linear-gradient(90deg, #FF4500, #FF8C00)",
  });

  return (
    <div style={cardStyle}>
      <h2 style={{ marginBottom: "5px", textShadow: "1px 1px #000" }}>
        {type.toUpperCase()}
      </h2>
      <p>Owner: {owner}</p>
      <p>Level: <span style={{ fontWeight: "bold" }}>{level}</span> {level >= 10 && "🎖️"}</p>

      <div style={{ marginTop: "10px" }}>
        <p>Hunger</p>
        <div style={barBackground}>
          <div style={progressStyle(hunger)}></div>
        </div>
      </div>

      <div style={{ marginTop: "10px" }}>
        <p>Happiness</p>
        <div style={barBackground}>
          <div style={progressStyle(happiness)}></div>
        </div>
      </div>

      <div style={{ marginTop: "15px" }}>
        <button onClick={handleFeed} style={buttonStyle}>Feed 🍖</button>
        <button onClick={handlePlay} style={buttonStyle}>Play 🎾</button>
        <button onClick={handleTrain} style={buttonStyle}>Train 🏋️</button>
      </div>
    </div>
  );
};

// Styles
const cardStyle = {
  border: "2px solid #FF4500",
  borderRadius: "15px",
  padding: "20px",
  width: "260px",
  margin: "20px auto",
  textAlign: "center",
  backgroundColor: "#24252A",
  color: "#D0D0D0",
  boxShadow: "0 0 15px rgba(0,0,0,0.6)",
};

const barBackground = {
  backgroundColor: "#555",
  borderRadius: "6px",
  height: "12px",
};

const buttonStyle = {
  padding: "8px 15px",
  margin: "5px",
  borderRadius: "8px",
  cursor: "pointer",
  backgroundColor: "#FF4500",
  color: "#fff",
  border: "none",
  fontSize: "14px",
  transition: "transform 0.1s",
};

export default PetCard;
