import React, { useState } from 'react';
import { LoaderSettings } from '../types';
import { Clipboard, Check, Terminal, FileCode, ShieldAlert } from 'lucide-react';

interface PythonCodeBuilderProps {
  settings: LoaderSettings;
  presetId: string;
}

export default function PythonCodeBuilder({ settings, presetId }: PythonCodeBuilderProps) {
  const [activeTab, setActiveTab] = useState<'tkinter' | 'pyqt' | 'pygame'>('tkinter');
  const [copied, setCopied] = useState(false);

  const primaryHex = settings.primaryColor;
  const secondaryHex = settings.secondaryColor;
  
  // Speed mapping for Python animations
  const pySpeedValue = (settings.speed * 15).toFixed(0);
  const particleCountPy = settings.particleCount;

  // CustomTkinter implementation (Highly clean, standard desktop loading frame with glass UI vibe)
  const tkCode = `import tkinter as tk
import customtkinter as ctk  # pip install customtkinter
import math
import random

# Designed with Loading Screen Studio
# Preset: ${presetId.toUpperCase()} Custom Build
PRIMARY_COLOR = "${primaryHex}"
SECONDARY_COLOR = "#0c1524"
ACCENT_COLOR = "#ffffff"
ANIM_SPEED = ${settings.speed}
PARTICLE_COUNT = ${particleCountPy}

class SmartLiquidFrame(ctk.CTkFrame):
    def __init__(self, master, **kwargs):
        super().__init__(master, **kwargs)
        self.configure(fg_color="#0e1726", border_color=PRIMARY_COLOR, border_width=1)
        
        # Setup Core Canvas for drawing particles and morphing SVG gooey-atoms
        self.canvas = tk.Canvas(
            self, 
            bg="#0e1726", 
            highlightthickness=0, 
            width=360, 
            height=320
        )
        self.canvas.pack(fill="both", expand=True, padx=10, pady=10)
        
        self.angle = 0
        self.particles = []
        self.progress = 0
        
        # Initialize background particles
        for _ in range(PARTICLE_COUNT):
            self.particles.append({
                "x": random.randint(0, 360),
                "y": random.randint(0, 320),
                "r": random.uniform(1.0, 3.5),
                "speed_y": random.uniform(-0.8, -0.2) * ANIM_SPEED,
                "speed_x": random.uniform(-0.3, 0.3) * ANIM_SPEED,
                "alpha": random.uniform(0.1, 0.7)
            })
            
        self.animate()

    def animate(self):
        self.canvas.delete("all")
        self.angle += 0.05 * ANIM_SPEED
        
        # 1. Update & Render Ambient Particles
        for p in self.particles:
            p["y"] += p["speed_y"]
            p["x"] += p["speed_x"]
            if p["y"] < 0:
                p["y"] = 320
                p["x"] = random.randint(0, 360)
            if p["x"] < 0 or p["x"] > 360:
                p["speed_x"] *= -1
                
            # Draw particle
            self.canvas.create_oval(
                p["x"] - p["r"], p["y"] - p["r"],
                p["x"] + p["r"], p["y"] + p["r"],
                fill=PRIMARY_COLOR, outline=""
            )
            
        # 2. Render Morphing Liquid Shapes (Math Morphing)
        cx, cy = 180, 160
        base_r = ${settings.liquidScale / 2}
        
        # Calculate morphing offsets through sinusoidal wave overlays
        points = []
        for i in range(120):
            theta = math.radians(i * 3)
            # Create interactive waving distortion matching speed inputs
            distortion = math.sin(theta * 5 + self.angle) * 12 + math.cos(theta * 3 - self.angle * 1.5) * 6
            r = base_r + distortion
            x = cx + r * math.cos(theta)
            y = cy + r * math.sin(theta)
            points.append((x, y))
            
        # Draw liquid nucleus
        self.canvas.create_polygon(points, fill=PRIMARY_COLOR, outline="", smooth=True)
        
        # Draw floating satellite sub-orbs
        sat_angle_1 = self.angle * 0.7
        sat_x = cx + (base_r + 20) * math.cos(sat_angle_1)
        sat_y = cy + (base_r + 20) * math.sin(sat_angle_1)
        sat_size = 18
        self.canvas.create_oval(
            sat_x - sat_size, sat_y - sat_size,
            sat_x + sat_size, sat_y + sat_size,
            fill=PRIMARY_COLOR, outline=""
        )

        sat_angle_2 = -self.angle * 1.2
        sat_x2 = cx + (base_r + 35) * math.cos(sat_angle_2)
        sat_y2 = cy + (base_r + 35) * math.sin(sat_angle_2)
        sat_size2 = 12
        self.canvas.create_oval(
            sat_x2 - sat_size2, sat_y2 - sat_size2,
            sat_x2 + sat_size2, sat_y2 + sat_size2,
            fill=PRIMARY_COLOR, outline=""
        )
        
        # 3. Floating Digital Glassmorphism Meter overlay
        self.progress += 0.3 * ANIM_SPEED
        if self.progress > 100:
            self.progress = 100
            
        # Draw Glass-Like Telemetry panel in canvas center
        self.canvas.create_rectangle(
            cx - 65, cy - 35, cx + 65, cy + 35,
            fill="#090d16", outline=PRIMARY_COLOR, width=1
        )
        self.canvas.create_text(
            cx, cy - 5,
            text=f"{int(self.progress)}%",
            fill=ACCENT_COLOR, font=("Consolas", 22, "bold")
        )
        self.canvas.create_text(
            cx, cy + 18,
            text="SYNCHRONIZING..." if self.progress < 100 else "CONVERGED",
            fill="#94a3b8", font=("Helvetica", 7, "bold")
        )
        
        if self.progress < 100:
            self.after(20, self.animate)
        else:
            # Subtle completion bounce
            self.canvas.create_text(
                cx, cy - 65,
                text="CRITICAL LAUNCH READY",
                fill=PRIMARY_COLOR, font=("Consolas", 10, "bold")
            )

class App(ctk.CTk):
    def __init__(self):
        super().__init__()
        self.title("Tesla/Apple Styled Premium Loader")
        self.geometry("450x450")
        self.configure(fg_color="#090e17")
        
        # Title Label
        self.label = ctk.CTkLabel(
            self, 
            text="CORE SYSTEM INITIALIZATION", 
            font=("Helvetica", 14, "bold"),
            text_color="#f8fafc"
        )
        self.label.pack(pady=20)
        
        # Loading Frame
        self.loader = SmartLiquidFrame(self)
        self.loader.pack(pady=10, fill="both", expand=True, padx=40)

if __name__ == "__main__":
    ctk.set_appearance_mode("dark")
    app = App()
    app.mainloop()
`;

  // PySide6 / PyQt6 enterprise grade loader utilizing native graphics effects and double-buffered GPU paint
  const pyqtCode = `import sys
import random
import math
from PyQt6.QtWidgets import QApplication, QMainWindow, QWidget, QVBoxLayout, QLabel
from PyQt6.QtCore import Qt, QTimer, QPointF
from PyQt6.QtGui import QPainter, QColor, QPen, QBrush, QRadialGradient, QFont

# Premium PyQt6 Visual Engine
# Customized dynamically via React configuration parameters
PRIMARY_HEX = "${primaryHex}"
ANIM_SPEED = ${settings.speed}
PARTICLE_COUNT = ${particleCountPy}

class LiquidLoaderCanvas(QWidget):
    def __init__(self):
        super().__init__()
        self.setMinimumSize(400, 400)
        self.angle = 0.0
        self.progress = 0
        self.speed = ANIM_SPEED
        
        # Spawn glowing particles
        self.particles = []
        for _ in range(PARTICLE_COUNT):
            self.particles.append({
                'x': random.uniform(20, 380),
                'y': random.uniform(20, 380),
                'r': random.uniform(1.5, 4.0),
                'vy': random.uniform(-1.0, -0.1) * self.speed,
                'vx': random.uniform(-0.5, 0.5) * self.speed,
                'alpha': random.randint(30, 160)
            })
            
        # Drive the rendering timer
        self.timer = QTimer(self)
        self.timer.timeout.connect(self.update_frame)
        self.timer.start(16) # ~60 FPS double buffered

    def update_frame(self):
        self.angle += 0.04 * self.speed
        self.progress += 0.25 * self.speed
        if self.progress > 100:
            self.progress = 100
            
        # Move particles
        for p in self.particles:
            p['y'] += p['vy']
            p['x'] += p['vx']
            if p['y'] < 0:
                p['y'] = 400
                p['x'] = random.uniform(0, 400)
            if p['x'] < 0 or p['x'] > 400:
                p['vx'] *= -1
                
        self.update() # Triggers paintEvent

    def paintEvent(self, event):
        painter = QPainter(self)
        painter.setRenderHint(QPainter.RenderHint.Antialiasing)
        
        # Clear background with elegant deep space blue-gray
        painter.fillRect(self.rect(), QColor("#080c14"))
        
        # 1. Paint particles
        p_color = QColor(PRIMARY_HEX)
        for p in self.particles:
            p_color.setAlpha(p['alpha'])
            painter.setBrush(QBrush(p_color))
            painter.setPen(Qt.PenStyle.NoPen)
            painter.drawEllipse(QPointF(p['x'], p['y']), p['r'], p['r'])
            
        # 2. Paint Liquid Liquid Blob
        cx, cy = self.width() / 2, self.height() / 2
        base_radius = ${settings.liquidScale / 2}
        
        # Radial gradient for deep inner glow (Tesla & Apple UI signature)
        grad = QRadialGradient(cx, cy, base_radius + 40)
        grad.setColorAt(0, QColor(PRIMARY_HEX))
        # Fade to custom secondary color
        grad.setColorAt(1, QColor("#1e1b4b"))
        
        painter.setBrush(QBrush(grad))
        painter.setPen(Qt.PenStyle.NoPen)
        
        # Creating organic morph via multi-harmonic Sine waves
        points = []
        steps = 140
        for i in range(steps):
            theta = (i * 2 * math.pi) / steps
            distortion = math.sin(theta * 6 + self.angle) * 14 + math.cos(theta * 3 - self.angle * 1.6) * 7
            r = base_radius + distortion
            px = cx + r * math.cos(theta)
            py = cy + r * math.sin(theta)
            points.append(QPointF(px, py))
            
        painter.drawPolygon(points)
        
        # Secondary satellite magnetic blob
        sat_angle1 = self.angle * 0.9
        sat_x = cx + (base_radius + 15) * math.cos(sat_angle1)
        sat_y = cy + (base_radius + 15) * math.sin(sat_angle1)
        painter.setBrush(QBrush(QColor(PRIMARY_HEX)))
        painter.drawEllipse(QPointF(sat_x, sat_y), 24, 24)
        
        # 3. Transparent Glass HUD overlay containing telemetry data
        hud_w, hud_h = 130, 70
        hud_rect = QPointF(cx - hud_w / 2, cy - hud_h / 2)
        
        # Translucent plate backdrop
        painter.setBrush(QBrush(QColor(10, 15, 25, 210))) # High-class dark acrylic
        g_pen = QPen(QColor(PRIMARY_HEX))
        g_pen.setWidth(1)
        painter.setPen(g_pen)
        painter.drawRoundedRect(int(hud_rect.x()), int(hud_rect.y()), hud_w, hud_h, 8, 8)
        
        # Rendering Progress Text
        painter.setPen(QColor("#ffffff"))
        painter.setFont(QFont("Consolas", 18, QFont.Weight.Bold))
        painter.drawText(
            int(hud_rect.x()), int(hud_rect.y() + 32), 
            hud_w, 30, 
            Qt.AlignmentFlag.AlignCenter, 
            f"{int(self.progress)}%"
        )
        
        # Status Subtitle
        painter.setPen(QColor("#a1a1aa"))
        painter.setFont(QFont("Arial", 7, QFont.Weight.Bold))
        painter.drawText(
            int(hud_rect.x()), int(hud_rect.y() + 48), 
            hud_w, 20, 
            Qt.AlignmentFlag.AlignCenter, 
            "ESTABLISHING CONTEXT" if self.progress < 100 else "SECURE LINK ACTIVE"
        )

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Tesla Ultra-Smooth HUD")
        self.setMinimumSize(450, 480)
        self.setStyleSheet("background-color: #060910;")
        
        central_widget = QWidget()
        layout = QVBoxLayout(central_widget)
        
        self.loader = LiquidLoaderCanvas()
        layout.addWidget(self.loader)
        
        self.setCentralWidget(central_widget)

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = MainWindow()
    window.show()
    sys.exit(app.exec())
`;

  // Pygame + Mathematical Liquid goo shaders inside direct framebuffer environment
  const pgCode = `import pygame  # pip install pygame
import random
import math
import sys

# High Performance Pygame Framebuffer Liquid Animation Engine
# Designed with Loading Screen Studio
PRIMARY_COLOR = pygame.Color("${primaryHex}")
BG_COLOR = pygame.Color("#070a14")
ANIM_SPEED = ${settings.speed}
PARTICLE_COUNT = ${particleCountPy}

pygame.init()
screen = pygame.display.set_mode((450, 450))
pygame.display.set_caption("Liquid Motion Physics Loader")
clock = pygame.time.Clock()

particles = []
for _ in range(PARTICLE_COUNT):
    particles.append({
        'x': random.uniform(0, 450),
        'y': random.uniform(0, 450),
        'r': random.uniform(1.5, 4.0),
        'speed_y': random.uniform(-1.2, -0.2) * ANIM_SPEED,
        'speed_x': random.uniform(-0.4, 0.4) * ANIM_SPEED,
        'alpha': random.randint(40, 200)
    })

angle = 0.0
progress = 0.0
font = pygame.font.SysFont("Consolas", 24, bold=True)
small_font = pygame.font.SysFont("Helvetica", 10, bold=True)

# Generate custom surf for alpha masking to mimic shader liquid "goo" filters
def draw_liquid_polygon(surface, color, center, base_radius, angle_step):
    points = []
    cx, cy = center
    steps = 100
    for i in range(steps):
        theta = (i * 2 * math.pi) / steps
        # Dynamic sine oscillator matching designer speeds
        distortion = math.sin(theta * 5 + angle_step) * 12 + math.cos(theta * 3 - angle_step * 1.4) * 6
        r = base_radius + distortion
        px = cx + r * math.cos(theta)
        py = cy + r * math.sin(theta)
        points.append((px, py))
        
    pygame.draw.polygon(surface, color, points)

while True:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            pygame.quit()
            sys.exit()
            
    screen.fill(BG_COLOR)
    angle += 0.04 * ANIM_SPEED
    
    # 1. Update and Render Ambient Background Particles
    for p in particles:
        p['y'] += p['speed_y']
        p['x'] += p['speed_x']
        if p['y'] < 0:
            p['y'] = 450
            p['x'] = random.uniform(0, 450)
            
        p_surf = pygame.Surface((int(p['r'] * 2), int(p['r'] * 2)), pygame.SRCALPHA)
        pygame.draw.circle(p_surf, (PRIMARY_COLOR.r, PRIMARY_COLOR.g, PRIMARY_COLOR.b, p['alpha']), (int(p['r']), int(p['r'])), int(p['r']))
        screen.blit(p_surf, (p['x'] - p['r'], p['y'] - p['r']))

    # 2. Draw Liquid Fluid Core
    cx, cy = 225, 225
    base_r = ${settings.liquidScale / 2}
    
    # Render organic liquid core
    draw_liquid_polygon(screen, PRIMARY_COLOR, (cx, cy), base_r, angle)
    
    # Render orbital moon
    sat_ang = angle * 0.8
    sat_x = cx + (base_r + 20) * math.cos(sat_ang)
    sat_y = cy + (base_r + 20) * math.sin(sat_ang)
    pygame.draw.circle(screen, PRIMARY_COLOR, (int(sat_x), int(sat_y)), 20)
    
    # 3. Telemetry Hud Overlay
    progress += 0.22 * ANIM_SPEED
    if progress > 100:
        progress = 100
        
    hud_width, hud_height = 140, 70
    hud_surf = pygame.Surface((hud_width, hud_height), pygame.SRCALPHA)
    # Glass UI backdrop
    pygame.draw.rect(hud_surf, (15, 23, 42, 220), (0, 0, hud_width, hud_height), border_radius=10)
    pygame.draw.rect(hud_surf, PRIMARY_COLOR, (0, 0, hud_width, hud_height), width=1, border_radius=10)
    
    # Blit progress percent text
    percent_text = font.render(f"{int(progress)}%", True, (255, 255, 255))
    hud_surf.blit(percent_text, percent_text.get_rect(center=(hud_width // 2, 25)))
    
    # Blit context subtext
    sub_text = small_font.render("COMPILING SYMMETRY", True, (161, 161, 170))
    hud_surf.blit(sub_text, sub_text.get_rect(center=(hud_width // 2, 50)))
    
    screen.blit(hud_surf, (cx - hud_width // 2, cy - hud_height // 2))
    
    pygame.display.flip()
    clock.tick(60)
`;

  const getCode = () => {
    switch (activeTab) {
      case 'tkinter': return tkCode;
      case 'pyqt': return pyqtCode;
      case 'pygame': return pgCode;
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="python-generator-glass" className="w-full bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl overflow-hidden mt-6 shadow-2xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/10 p-4 gap-4 bg-black/20">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-semibold text-white">Python Source Exporter</h3>
            <p className="text-xs text-zinc-400">Pristine desktop assets customized with your sliders</p>
          </div>
        </div>
        
        {/* Tab Controls for different python implementations */}
        <div className="flex bg-black/60 rounded-lg p-1 border border-white/10 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('tkinter')}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-md text-xs font-medium font-mono transition-all duration-200 cursor-pointer ${
              activeTab === 'tkinter'
                ? 'bg-white/10 text-white border border-white/10'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            CustomTkinter
          </button>
          <button
            onClick={() => setActiveTab('pyqt')}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-md text-xs font-medium font-mono transition-all duration-200 cursor-pointer ${
              activeTab === 'pyqt'
                ? 'bg-white/10 text-white border border-white/10'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            PyQt6
          </button>
          <button
            onClick={() => setActiveTab('pygame')}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-md text-xs font-medium font-mono transition-all duration-200 cursor-pointer ${
              activeTab === 'pygame'
                ? 'bg-white/10 text-white border border-white/10'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Pygame
          </button>
        </div>
      </div>

      {/* Warning/Requirement Info Bar */}
      <div className="flex items-center gap-2 bg-amber-500/10 border-b border-white/10 px-4 py-2.5 text-[11px] text-amber-200 font-sans">
        <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
        <span>
          Requirement: Install package dependencies before launching locally! For CustomTkinter: <code className="bg-amber-950/50 px-1 py-0.5 rounded text-amber-300 border border-amber-500/20">pip install customtkinter</code>. For PyQt6: <code className="bg-amber-950/50 px-1 py-0.5 rounded text-amber-300 border border-amber-500/20">pip install PyQt6</code>.
        </span>
      </div>

      {/* Code Viewer Panel */}
      <div className="relative">
        <button
          onClick={copyToClipboard}
          className="absolute right-4 top-4 bg-black/60 p-2.5 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-neutral-900 transition-all flex items-center gap-1.5 text-xs hover:border-white/20 z-10 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 font-bold">Copied!</span>
            </>
          ) : (
            <>
              <Clipboard className="w-4 h-4" />
              <span>Copy Code</span>
            </>
          )}
        </button>

        <pre className="p-5 overflow-auto max-h-[480px] font-mono text-xs text-zinc-300 leading-relaxed bg-black/40">
          <code>{getCode()}</code>
        </pre>
      </div>

      {/* Footer Info */}
      <div className="bg-black/60 p-3 px-4 border-t border-white/10 flex justify-between items-center text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <FileCode className="w-3.5 h-3.5 text-zinc-400" />
          Output: <span className="text-zinc-350 font-mono font-medium">loader_{presetId}_{activeTab}.py</span>
        </span>
        <span>Python 3.8+ Compatible</span>
      </div>
    </div>
  );
}
