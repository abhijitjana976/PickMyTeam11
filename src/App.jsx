import React, { useMemo, useState } from "react";
import { useEffect } from "react";

import AvailablePlayers from "./components/AvailablePlayers";
import SelectedPlayers from "./components/SelectedPlayers";

/* ---------- sample data: 30 players ---------- */
const PLAYERS = [
  // Batsmen (10)
  { id: "b1", name: "Rohit Sharma", role: "Batsman" },
  { id: "b2", name: "Shikhar Dhawan", role: "Batsman" },
  { id: "b3", name: "KL Rahul", role: "Batsman" },
  { id: "b4", name: "Virat Kohli", role: "Batsman" },
  { id: "b5", name: "Shreyas Iyer", role: "Batsman" },
  { id: "b6", name: "Devdutt Padikkal", role: "Batsman" },
  { id: "b7", name: "Ishan Kishan", role: "Batsman" },
  { id: "b8", name: "Prithvi Shaw", role: "Batsman" },
  { id: "b9", name: "Suryakumar Yadav", role: "Batsman" },
  { id: "b10", name: "Yashasvi Jaiswal", role: "Batsman" },

  // Wicketkeepers (3)
  { id: "w1", name: "MS Dhoni", role: "Wicketkeeper" },
  { id: "w2", name: "Dinesh Karthik", role: "Wicketkeeper" },
  { id: "w3", name: "Rishabh Pant", role: "Wicketkeeper" },

  // Allrounders (5)
  { id: "a1", name: "Hardik Pandya", role: "Allrounder" },
  { id: "a2", name: "Ravindra Jadeja", role: "Allrounder" },
  { id: "a3", name: "Vijay Shankar", role: "Allrounder" },
  { id: "a4", name: "Ben Stokes", role: "Allrounder" },
  { id: "a5", name: "Glenn Maxwell", role: "Allrounder" },

  // Bowlers (12)
  { id: "o1", name: "Jasprit Bumrah", role: "Bowler" },
  { id: "o2", name: "Mohammad Siraj", role: "Bowler" },
  { id: "o3", name: "Yuzvendra Chahal", role: "Bowler" },
  { id: "o4", name: "Ravichandran Ashwin", role: "Bowler" },
  { id: "o5", name: "Bhuvneshwar Kumar", role: "Bowler" },
  { id: "o6", name: "Kuldeep Yadav", role: "Bowler" },
  { id: "o7", name: "Shardul Thakur", role: "Bowler" },
  { id: "o8", name: "Deepak Chahar", role: "Bowler" },
  { id: "o9", name: "T Natarajan", role: "Bowler" },
  { id: "o10", name: "Trent Boult", role: "Bowler" },
  { id: "o11", name: "Wahab Riaz", role: "Bowler" },
  { id: "o12", name: "Kagiso Rabada", role: "Bowler" },
];

/* ---------- role limits ---------- */
const ROLE_LIMITS = {
  Batsman: 5,
  Wicketkeeper: 2,
  Allrounder: 4,
  Bowler: 4,
};

// function App() {
//   const [selected, setSelected] = useState([]); // selected players

//   // counts per role derived from selected
//   const counts = useMemo(() => {
//     return selected.reduce((acc, p) => {
//       acc[p.role] = (acc[p.role] || 0) + 1;
//       return acc;
//     }, {});
//   }, [selected]);

//   useEffect(() => {
//     if (selected.length === 15) {
//       alert("Completed")
//     }
//   }, [selected])

//   // // helper: how many left for each role
//   // const remainingFor = (role) => {
//   //   const used = counts[role] || 0;
//   //   const limit = ROLE_LIMITS[role] || 0;
//   //   return Math.max(limit - used, 0);
//   // };

//   const isSelected = (player) => selected.some((p) => p.id === player.id);

//   const canAdd = (player) => {
//     // do not add if already selected or role quota reached
//     if (isSelected(player)) return false;
//     const used = counts[player.role] || 0;
//     return used < (ROLE_LIMITS[player.role] || 0);
//   };

//   function addPlayer(player) {
//     if (!canAdd(player)) return;
//     setSelected((s) => [...s, player]);
//   }

//   function removePlayer(id) {
//     setSelected((s) => s.filter((p) => p.id !== id));
//   }

//   return (
//     <div className="container">
//       {/* LEFT: full list */}
//       <div className="left" aria-label="Available players (left)">
//         <h2>Available Players</h2>
//         <p style={{ color: "#6b7280", marginTop: 4 }}>
//           Add players — limits: Batsman {ROLE_LIMITS.Batsman}, WKeeper {ROLE_LIMITS.Wicketkeeper}, Allrounder {ROLE_LIMITS.Allrounder}, Bowler {ROLE_LIMITS.Bowler}
//         </p>

//         <div style={{ marginTop: 12 }}>
//           {PLAYERS.map((p) => {
//             const disabled = !canAdd(p);
//             return (
//               <div className="player-row" key={p.id}>
//                 <div className="player-meta">
//                   <div className="avatar">{p.name.split(" ").map(n=>n[0]).slice(0,2).join("")}</div>
//                   <div>
//                     <div style={{ fontWeight: 600 }}>{p.name}</div>
//                     <div className="role">{p.role}</div>
//                   </div>
//                 </div>

//                 <div>
//                   <button
//                     className="add-btn"
//                     onClick={() => addPlayer(p)}
//                     disabled={disabled}
//                     title={disabled ? (isSelected(p) ? "Already selected" : `Limit reached for ${p.role}`) : `Add ${p.name}`}
//                   >
//                     {isSelected(p) ? "Added" : "Add"}
//                   </button>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* RIGHT: selected team (half width) */}
//       <div className="right" aria-label="Selected team (right)">
//         <h2>Selected Team ({selected.length}/15)</h2>

//         <div className="summary" style={{ marginTop: 8 }}>
//           {Object.keys(ROLE_LIMITS).map((role) => (
//             <div key={role} className="summary-item">
//               {role}: {counts[role] || 0} / {ROLE_LIMITS[role]}
//             </div>
//           ))}
//         </div>

//         {selected.length === 0 ? (
//           <div className="empty">No players selected — add from the left.</div>
//         ) : (
//           <div>
//             {selected.map((p) => (
//               <div className="selected-item" key={p.id}>
//                 <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//                   <div className="avatar">{p.name.split(" ").map(n=>n[0]).slice(0,2).join("")}</div>
//                   <div>
//                     <div style={{ fontWeight: 600 }}>{p.name}</div>
//                     <div className="role">{p.role}</div>
//                   </div>
//                 </div>

//                 <div>
//                   <button className="delete-btn" onClick={() => removePlayer(p.id)} aria-label={`Remove ${p.name}`}>
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

function App() {
  const [selected, setSelected] = useState([]); // selected players

  // counts per role derived from selected
  const counts = useMemo(() => {
    return selected.reduce((acc, p) => {
      acc[p.role] = (acc[p.role] || 0) + 1;
      return acc;
    }, {});
  }, [selected]);

  useEffect(() => {
    if (selected.length === 15) {
      alert("Completed");
    }
  }, [selected]);

  // // helper: how many left for each role
  // const remainingFor = (role) => {
  //   const used = counts[role] || 0;
  //   const limit = ROLE_LIMITS[role] || 0;
  //   return Math.max(limit - used, 0);
  // };

  const isSelected = (player) => selected.some((p) => p.id === player.id);

  const canAdd = (player) => {
    // do not add if already selected or role quota reached
    if (isSelected(player)) return false;
    const used = counts[player.role] || 0;
    return used < (ROLE_LIMITS[player.role] || 0);
  };

  function addPlayer(player) {
    if (!canAdd(player)) return;
    setSelected((s) => [...s, player]);
  }

  function removePlayer(id) {
    setSelected((s) => s.filter((p) => p.id !== id));
  }
  return (
    <>
      <div className="container">
        <AvailablePlayers
          PLAYERS={PLAYERS}
          addPlayer={addPlayer}
          canAdd={canAdd}
          isSelected={isSelected}
          roleLimits={ROLE_LIMITS}
        />
        <SelectedPlayers
          selected={selected}
          removePlayer={removePlayer}
          counts={counts}
          roleLimits={ROLE_LIMITS}
        />
      </div>
    </>
  );
}

export default App;
