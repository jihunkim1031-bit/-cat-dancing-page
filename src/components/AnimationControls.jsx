export default function AnimationControls({
  isPlaying,
  onToggle,
  onReset,
  speed,
  onSpeedChange,
  moves,
  moveId,
  onMoveChange,
}) {
  return (
    <section className="controls" aria-label="애니메이션 제어">
      <div className="controls__row controls__row--main">
        <button
          type="button"
          className="btn btn--primary"
          onClick={onToggle}
          aria-pressed={isPlaying}
        >
          <span aria-hidden="true">{isPlaying ? '⏸' : '▶'}</span>
          {isPlaying ? '정지' : '춤추기'}
        </button>
        <button type="button" className="btn btn--ghost" onClick={onReset}>
          <span aria-hidden="true">↺</span>
          초기화
        </button>
      </div>

      <fieldset className="controls__group controls__group--moves">
        <legend className="controls__legend">춤 동작</legend>
        <div className="chips" role="group">
          {moves.map((move) => (
            <button
              key={move.id}
              type="button"
              className="chip"
              aria-pressed={move.id === moveId}
              onClick={() => onMoveChange(move.id)}
            >
              <span aria-hidden="true">{move.emoji}</span>
              {move.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="controls__group controls__group--speed">
        <label className="controls__legend" htmlFor="speed">
          속도 <span className="controls__value">{speed.toFixed(1)}배</span>
        </label>
        <input
          id="speed"
          className="slider"
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speed}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
        />
      </div>
    </section>
  )
}
