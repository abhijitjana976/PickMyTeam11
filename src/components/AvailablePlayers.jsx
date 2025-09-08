import SelectedTeams from "./SelectedTeams";

function AvailablePlayers({
  PLAYERS,
  addPlayer,
  canAdd,
  isSelected,
  roleLimits,
}) {
  console.log("Players =>>>", PLAYERS);
  return (
    <div className="left" aria-label="Available players (left)">
      <h2>Available Players</h2>
      <p style={{ color: "#6b7280", marginTop: 4 }}>
        Add players — limits: Batsman {roleLimits.Batsman}, WKeeper{" "}
        {roleLimits.Wicketkeeper}, Allrounder {roleLimits.Allrounder}, Bowler{" "}
        {roleLimits.Bowler}
      </p>

      <div style={{ marginTop: 12 }}>
        {PLAYERS.map((p) => {
          return (
            <SelectedTeams
              key={p.id}
              player={p}
              addPlayer={addPlayer}
              canAdd={canAdd}
              isSelected={isSelected}
            />
          );
        })}
      </div>
    </div>
  );
}

export default AvailablePlayers;
