import { useCallback, useEffect, useState } from 'react'

export const DANCE_MOVES = [
  { id: 'wiggle', label: '흔들기', emoji: '🕺', className: 'move-wiggle' },
  { id: 'jump', label: '점프', emoji: '🐾', className: 'move-jump' },
  { id: 'spin', label: '회전', emoji: '💫', className: 'move-spin' },
  { id: 'groove', label: '스텝', emoji: '🎶', className: 'move-groove' },
]

const DEFAULT_MOVE = DANCE_MOVES[0]

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function useAnimation() {
  // 모션 최소화를 선호하는 사용자에게는 정지 상태로 시작
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())
  const [speed, setSpeed] = useState(1)
  const [moveId, setMoveId] = useState(DEFAULT_MOVE.id)

  const toggle = useCallback(() => setIsPlaying((playing) => !playing), [])

  const reset = useCallback(() => {
    setSpeed(1)
    setMoveId(DEFAULT_MOVE.id)
    setIsPlaying(true)
  }, [])

  // 스페이스바로 재생/정지. 버튼·슬라이더에 포커스가 있으면 기본 동작을 막지 않는다.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.code !== 'Space') return
      if (event.target?.closest?.('button, input, select, textarea, a[href]')) return
      event.preventDefault()
      toggle()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggle])

  const move = DANCE_MOVES.find((item) => item.id === moveId) ?? DEFAULT_MOVE

  return {
    isPlaying,
    toggle,
    reset,
    speed,
    setSpeed,
    moveId,
    setMoveId,
    move,
    // 모든 keyframes 길이의 기준이 되는 한 박자 길이
    beat: `${(1 / speed).toFixed(3)}s`,
  }
}
