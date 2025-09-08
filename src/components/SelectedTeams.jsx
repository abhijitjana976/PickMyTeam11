console.log("hi")
function SelectedTeams({ player, addPlayer, canAdd, isSelected }) {
  const disabled = !canAdd(player);
  console.log("player1 => ", player)
  return (
    <div className="player-row" key={player.id}>
      <div className="player-meta">
        <div className="avatar">
          {player.name
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")}
        </div>
        <div>
          <div style={{ fontWeight: 600 }}>{player.name}</div>
          <div className="role">{player.role}</div>
        </div>
      </div>

      <div>
        <button
          className="add-btn"
          onClick={() => addPlayer(player)}
          disabled={disabled}
          title={
            disabled
              ? isSelected(player)
                ? "Already selected"
                : `Limit reached for ${player.role}`
              : `Add ${player.name}`
          }
        >
          {isSelected(player) ? "Added" : "Add"}
        </button>
      </div>
    </div>
  );
}

export default SelectedTeams;
