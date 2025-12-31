import { useState } from 'react';
import Minimap from './Minimap';
import Controls from './Controls';
import './App.css';

const MINIMAP_WIDTH = 400;
const MINIMAP_HEIGHT = 400;
const MOVE_STEP = 50;
const ZOOM_STEP = 0.2;
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;

export default function App() {
  const [cameraX, setCameraX] = useState(200);
  const [cameraY, setCameraY] = useState(200);
  const [cameraZoom, setCameraZoom] = useState(1.5);

  const handleZoomIn = () => {
    setCameraZoom(prev => Math.min(prev + ZOOM_STEP, MAX_ZOOM));
  };

  const handleZoomOut = () => {
    setCameraZoom(prev => Math.max(prev - ZOOM_STEP, MIN_ZOOM));
  };

  const handleMoveUp = () => {
    setCameraY(prev => Math.max(prev - MOVE_STEP, 0));
  };

  const handleMoveDown = () => {
    setCameraY(prev => Math.min(prev + MOVE_STEP, MINIMAP_HEIGHT * 2));
  };

  const handleMoveLeft = () => {
    setCameraX(prev => Math.max(prev - MOVE_STEP, 0));
  };

  const handleMoveRight = () => {
    setCameraX(prev => Math.min(prev + MOVE_STEP, MINIMAP_WIDTH * 2));
  };

  const handleReset = () => {
    setCameraX(200);
    setCameraY(200);
    setCameraZoom(1.5);
  };

  const handleCameraMove = (x: number, y: number) => {
    setCameraX(x);
    setCameraY(y);
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <div className="minimap-wrapper">
          <Minimap
            width={MINIMAP_WIDTH}
            height={MINIMAP_HEIGHT}
            cameraX={cameraX}
            cameraY={cameraY}
            cameraZoom={cameraZoom}
            onCameraMove={handleCameraMove}
          />
        </div>
        <Controls
          cameraX={cameraX}
          cameraY={cameraY}
          cameraZoom={cameraZoom}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onMoveUp={handleMoveUp}
          onMoveDown={handleMoveDown}
          onMoveLeft={handleMoveLeft}
          onMoveRight={handleMoveRight}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}
