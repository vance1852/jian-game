<template>
  <div class="game-canvas-wrapper">
    <canvas ref="canvasRef" class="game-canvas"></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { GameEngine } from '@/game/GameEngine'
import { GameState } from '@/types/game'

const emit = defineEmits<{
  'state-change': [state: GameState]
  'score-change': [score: number]
  'kills-change': [kills: number]
  'game-over': [score: number, level: number]
  'victory': [score: number, level: number]
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let engine: GameEngine | null = null

onMounted(() => {
  if (canvasRef.value) {
    engine = new GameEngine(canvasRef.value)
    
    engine.onStateChange = (state) => emit('state-change', state)
    engine.onScoreChange = (score) => emit('score-change', score)
    engine.onKillsChange = (kills) => emit('kills-change', kills)
    engine.onGameOver = (score, level) => emit('game-over', score, level)
    engine.onVictory = (score, level) => emit('victory', score, level)
  }
})

onUnmounted(() => {
  engine?.destroy()
})

function startGame(): void {
  engine?.startGame()
}

function resume(): void {
  engine?.resume()
}

function stop(): void {
  engine?.stop()
}

defineExpose({ startGame, resume, stop })
</script>

<style lang="scss" scoped>
.game-canvas-wrapper {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.game-canvas {
  display: block;
  cursor: pointer;
}
</style>
