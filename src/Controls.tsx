import './Controls.css';

interface ControlsProps {
  cameraX: number;
  cameraY: number;
  cameraZoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onReset: () => void;
}

export default function Controls({
  cameraX,
  cameraY,
  cameraZoom,
  onZoomIn,
  onZoomOut,
  onMoveUp,
  onMoveDown,
  onMoveLeft,
  onMoveRight,
  onReset,
}: ControlsProps) {
  return (
    <div className="controls-container">
      <h2>Minimap Controls</h2>

      <div className="control-section">
        <h3>Zoom</h3>
        <div className="button-group">
          <button onClick={onZoomIn} className="control-button">
            🔍+ Zoom In
          </button>
          <button onClick={onZoomOut} className="control-button">
            🔍- Zoom Out
          </button>
        </div>
        <div className="info-text">Zoom: {cameraZoom.toFixed(2)}x</div>
      </div>

      <div className="control-section">
        <h3>Camera Position</h3>
        <div className="button-grid">
          <div></div>
          <button onClick={onMoveUp} className="control-button">
            ⬆️ Up
          </button>
          <div></div>
          <button onClick={onMoveLeft} className="control-button">
            ⬅️ Left
          </button>
          <button onClick={onReset} className="control-button reset-button">
            🎯 Reset
          </button>
          <button onClick={onMoveRight} className="control-button">
            ➡️ Right
          </button>
          <div></div>
          <button onClick={onMoveDown} className="control-button">
            ⬇️ Down
          </button>
          <div></div>
        </div>
        <div className="info-text">
          Position: ({Math.round(cameraX)}, {Math.round(cameraY)})
        </div>
      </div>

      <div className="control-section">
        <div className="instructions">
          <h4>Instructions:</h4>
          <ul>
            <li>Use buttons to control camera movement</li>
            <li>Click/drag on minimap to move viewport</li>
            <li>Yellow rectangle shows current viewport</li>
            <li>Green/Red dots are map objects</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
