export class Particle {
  x: number;
  y: number;
  size: number;
  lifespan: number;
  maxLifespan: number;
  vx: number;
  vy: number;
  opacity: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 8; // Larger, more visible particles
    this.maxLifespan = 120; // Longer lifespan
    this.lifespan = this.maxLifespan;
    this.vx = (Math.random() - 0.5) * 0.5; // Slower movement
    this.vy = (Math.random() - 0.5) * 0.5;
    this.opacity = 1;
  }

  isAlive(): boolean {
    return this.lifespan > 0;
  }

  update(): void {
    this.lifespan -= 1;
    this.x += this.vx;
    this.y += this.vy;
    this.opacity = this.lifespan / this.maxLifespan;
    // Don't shrink as much to keep particles more visible
    this.size *= 0.995;
  }

  draw(context: CanvasRenderingContext2D): void {
    context.save();
    context.globalAlpha = this.opacity;
    context.beginPath();
    context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    context.fillStyle = '#35EEEE';
    context.fill();
    context.restore();
  }
}


