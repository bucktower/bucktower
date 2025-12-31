# Minimap with PixiJS React

An interactive minimap component built with React, TypeScript, and @pixi/react. This project demonstrates a fully functional minimap with camera controls, viewport visualization, and interactive navigation.

## Features

- **Interactive Minimap**: Click or drag on the minimap to move the camera viewport
- **React Button Controls**: Control camera movement and zoom using React buttons
- **Visual Feedback**: Yellow rectangle shows current viewport position and zoom level
- **Random Map Objects**: Green and red dots represent objects on the map
- **Grid Background**: Visual grid for better spatial awareness
- **Responsive Design**: Works on different screen sizes

## Technologies Used

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe code
- **@pixi/react**: React bindings for PixiJS
- **PixiJS 7**: High-performance 2D WebGL renderer
- **Vite**: Fast build tool and dev server

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/bucktower/bucktower.git
cd bucktower
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Camera Controls

- **Zoom In/Out**: Adjust the viewport zoom level (0.5x - 3x)
- **Arrow Buttons**: Move the camera in four directions
- **Reset**: Return camera to default position and zoom
- **Click/Drag**: Click or drag directly on the minimap to move the viewport

### Component Structure

- `src/App.tsx`: Main application component managing state
- `src/Minimap.tsx`: PixiJS-powered minimap component
- `src/Controls.tsx`: React button controls interface
- `src/main.tsx`: Application entry point

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Customization

You can customize the minimap by modifying constants in `src/App.tsx`:

- `MINIMAP_WIDTH`: Width of the minimap (default: 400)
- `MINIMAP_HEIGHT`: Height of the minimap (default: 400)
- `MOVE_STEP`: Camera movement step size (default: 50)
- `ZOOM_STEP`: Zoom increment/decrement (default: 0.2)
- `MIN_ZOOM`/`MAX_ZOOM`: Zoom limits (default: 0.5 - 3)

## License

MIT
