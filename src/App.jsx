import AnimationControls from './components/AnimationControls'
import DancingCat from './components/DancingCat'
import Layout from './components/Layout'
import { DANCE_MOVES, useAnimation } from './hooks/useAnimation'
import './styles/global.css'
import './styles/animations.css'

export default function App() {
  const {
    isPlaying,
    toggle,
    reset,
    speed,
    setSpeed,
    moveId,
    setMoveId,
    move,
    beat,
  } = useAnimation()

  return (
    <Layout>
      <DancingCat
        isPlaying={isPlaying}
        beat={beat}
        move={move}
        onToggle={toggle}
      />

      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
        moves={DANCE_MOVES}
        moveId={moveId}
        onMoveChange={setMoveId}
      />

      <p className="sr-only" aria-live="polite">
        {isPlaying
          ? `${move.label} 동작 재생 중, 속도 ${speed.toFixed(1)}배`
          : '애니메이션 정지'}
      </p>
    </Layout>
  )
}
