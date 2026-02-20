import { CANVAS_WIDTH, CANVAS_HEIGHT, ROAD_WIDTH, ROAD_LEFT, ROAD_RIGHT, ROAD_CENTER } from '@/config/gameConfig'

export class BackgroundRenderer {
  constructor(private ctx: CanvasRenderingContext2D) {}

  public render(): void {
    // 天空渐变
    const gradient = this.ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT)
    gradient.addColorStop(0, '#5b9bd5')
    gradient.addColorStop(0.3, '#7ec8e3')
    gradient.addColorStop(0.6, '#98d8aa')
    gradient.addColorStop(1, '#4a7c59')
    this.ctx.fillStyle = gradient
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

    // 远山
    this.ctx.fillStyle = '#2d5a3d'
    this.ctx.beginPath()
    this.ctx.moveTo(0, 100)
    this.ctx.bezierCurveTo(60, 50, 120, 80, 180, 60)
    this.ctx.bezierCurveTo(240, 40, 320, 70, 400, 90)
    this.ctx.lineTo(400, 160)
    this.ctx.lineTo(0, 160)
    this.ctx.fill()

    this.ctx.fillStyle = '#3d6b4f'
    this.ctx.beginPath()
    this.ctx.moveTo(0, 130)
    this.ctx.bezierCurveTo(100, 90, 180, 120, 250, 100)
    this.ctx.bezierCurveTo(320, 80, 360, 110, 400, 125)
    this.ctx.lineTo(400, 200)
    this.ctx.lineTo(0, 200)
    this.ctx.fill()

    // 树木
    this.renderTree(15, 170, 0.8)
    this.renderTree(365, 165, 0.9)
    this.renderTree(45, 195, 0.7)
    this.renderTree(345, 190, 0.75)
  }

  public renderRoad(roadOffset: number): void {
    const roadGradient = this.ctx.createLinearGradient(ROAD_LEFT, 0, ROAD_RIGHT, 0)
    roadGradient.addColorStop(0, '#4a6a3a')
    roadGradient.addColorStop(0.05, '#5a7a4a')
    roadGradient.addColorStop(0.5, '#6a8a5a')
    roadGradient.addColorStop(0.95, '#5a7a4a')
    roadGradient.addColorStop(1, '#4a6a3a')
    this.ctx.fillStyle = roadGradient
    this.ctx.fillRect(ROAD_LEFT, 0, ROAD_WIDTH, CANVAS_HEIGHT)

    // 边缘
    this.ctx.fillStyle = '#5d4e37'
    this.ctx.fillRect(ROAD_LEFT - 10, 0, 14, CANVAS_HEIGHT)
    this.ctx.fillRect(ROAD_RIGHT - 4, 0, 14, CANVAS_HEIGHT)
    
    // 石头纹理
    this.ctx.fillStyle = '#6d5e47'
    for (let y = roadOffset % 30; y < CANVAS_HEIGHT; y += 30) {
      this.ctx.fillRect(ROAD_LEFT - 8, y, 10, 12)
      this.ctx.fillRect(ROAD_RIGHT - 2, y + 15, 10, 12)
    }

    // 中线
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
    this.ctx.lineWidth = 4
    this.ctx.setLineDash([35, 25])
    this.ctx.beginPath()
    for (let y = -60 + roadOffset; y < CANVAS_HEIGHT + 60; y += 60) {
      this.ctx.moveTo(ROAD_CENTER, y)
      this.ctx.lineTo(ROAD_CENTER, y + 35)
    }
    this.ctx.stroke()
    this.ctx.setLineDash([])

    // 草丛
    for (let i = 0; i < 10; i++) {
      const y = ((i * 75 + roadOffset * 1.2) % (CANVAS_HEIGHT + 40)) - 20
      this.renderGrass(ROAD_LEFT - 22, y)
      this.renderGrass(ROAD_RIGHT + 8, y)
    }
  }

  private renderTree(x: number, y: number, scale: number): void {
    this.ctx.save()
    this.ctx.translate(x, y)
    this.ctx.scale(scale, scale)
    
    this.ctx.fillStyle = '#5d4037'
    this.ctx.fillRect(-4, 0, 8, 20)
    
    this.ctx.fillStyle = '#2e7d32'
    this.ctx.beginPath()
    this.ctx.moveTo(0, -35)
    this.ctx.lineTo(-18, 0)
    this.ctx.lineTo(18, 0)
    this.ctx.closePath()
    this.ctx.fill()
    
    this.ctx.fillStyle = '#388e3c'
    this.ctx.beginPath()
    this.ctx.moveTo(0, -25)
    this.ctx.lineTo(-14, 5)
    this.ctx.lineTo(14, 5)
    this.ctx.closePath()
    this.ctx.fill()
    
    this.ctx.fillStyle = '#43a047'
    this.ctx.beginPath()
    this.ctx.moveTo(0, -15)
    this.ctx.lineTo(-10, 10)
    this.ctx.lineTo(10, 10)
    this.ctx.closePath()
    this.ctx.fill()
    
    this.ctx.restore()
  }

  private renderGrass(x: number, y: number): void {
    this.ctx.fillStyle = '#4a7c59'
    this.ctx.beginPath()
    this.ctx.moveTo(x, y + 12)
    this.ctx.lineTo(x + 3, y)
    this.ctx.lineTo(x + 6, y + 12)
    this.ctx.fill()
    this.ctx.beginPath()
    this.ctx.moveTo(x + 4, y + 12)
    this.ctx.lineTo(x + 8, y + 2)
    this.ctx.lineTo(x + 12, y + 12)
    this.ctx.fill()
  }
}
