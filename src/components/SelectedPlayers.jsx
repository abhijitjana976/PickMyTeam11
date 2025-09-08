function SelectedPlayers({selected, removePlayer, counts, roleLimits}) {
  return (
    <div className="right" aria-label="Selected team (right)">
      <h2>Selected Team ({selected.length}/15)</h2>

      <div className="summary" style={{ marginTop: 8 }}>
        {Object.keys(roleLimits).map((role) => (
          <div key={role} className="summary-item">
            {role}: {counts[role] || 0} / {roleLimits[role]}
          </div>
        ))}
      </div>

      {selected.length === 0 ? (
        <div className="empty">No players selected — add from the left.</div>
      ) : (
        <div>
          {selected.map((p) => (
            <div className="selected-item" key={p.id}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div className="avatar">
                  {p.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div className="role">{p.role}</div>
                </div>
              </div>

              <div>
                <button
                  className="delete-btn"
                  onClick={() => removePlayer(p.id)}
                  aria-label={`Remove ${p.name}`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SelectedPlayers;
