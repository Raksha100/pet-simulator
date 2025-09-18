import React, { useState } from "react";
import AdoptPet from "./AdoptPet";
import PetCard from "./PetCard";
import Leaderboard from "./Leaderboard"; // ✅ Import Leaderboard

function App() {
  // State to store adopted pet info, owner name, and Firestore pet ID
  const [adoptedPet, setAdoptedPet] = useState(null);
  const [ownerName, setOwnerName] = useState("");
  const [petId, setPetId] = useState(null);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>🐾 Pet Simulator: Reddit Edition</h1>

      {/* Show AdoptPet form only if no pet is adopted yet */}
      {!adoptedPet && (
        <AdoptPet
          onAdopt={(pet, owner, id) => {
            setAdoptedPet(pet);   // store pet info (type, level, hunger, happiness)
            setOwnerName(owner);   // store username
            setPetId(id);          // store Firestore pet ID for updates
          }}
        />
      )}

      {/* Show PetCard once a pet is adopted */}
      {adoptedPet && (
        <PetCard pet={adoptedPet} owner={ownerName} petId={petId} />
      )}

      {/* ✅ Show the community leaderboard */}
      <Leaderboard />
    </div>
  );
}

export default App;
