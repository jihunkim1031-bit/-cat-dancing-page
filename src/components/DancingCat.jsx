import CatSvg from './CatSvg'

const NOTES = [
  { symbol: '♪', left: '10%', delay: 0 },
  { symbol: '♫', left: '24%', delay: 1.4 },
  { symbol: '♩', left: '40%', delay: 2.6 },
  { symbol: '♬', left: '62%', delay: 0.8 },
  { symbol: '♪', left: '78%', delay: 2 },
  { symbol: '♫', left: '90%', delay: 3.2 },
]

export default function DancingCat({ isPlaying, beat, move, onToggle }) {
  return (
    <section
      className={`stage ${move.className} ${isPlaying ? 'is-playing' : 'is-paused'}`}
      style={{ '--beat': beat }}
    >
      <div className="stage-lights" aria-hidden="true">
        <span className="light light--l" />
        <span className="light light--r" />
      </div>

      <ul className="notes" aria-hidden="true">
        {NOTES.map((note, index) => (
          <li
            key={`${note.symbol}-${index}`}
            className="note"
            style={{
              left: note.left,
              animationDelay: `calc(var(--beat) * ${note.delay})`,
            }}
          >
            {note.symbol}
          </li>
        ))}
      </ul>

      <div className="cat-scene">
        <button
          type="button"
          className="cat-hit"
          onClick={onToggle}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? '고양이 춤 정지' : '고양이 춤 시작'}
        >
          <CatSvg />
        </button>
      </div>

      <div className="floor" aria-hidden="true">
        <span className="floor-glow" />
      </div>
    </section>
  )
}
