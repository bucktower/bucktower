import { Stage, Container, Graphics, Text } from '@pixi/react';
import { useCallback, useState, useEffect } from 'react';
import * as PIXI from 'pixi.js';

interface MinimapProps {
  width: number;
  height: number;
  cameraX: number;
  cameraY: number;
  cameraZoom: number;
  onCameraMove?: (x: number, y: number) => void;
}

interface MapObject {
  x: number;
  y: number;
  color: number;
  size: number;
}

export default function Minimap({
  width,
  height,
  cameraX,
  cameraY,
  cameraZoom,
  onCameraMove,
}: MinimapProps) {
  const [mapObjects] = useState<MapObject[]>(() => {
    // Generate random objects on the map
    const objects: MapObject[] = [];
    for (let i = 0; i < 50; i++) {
      objects.push({
        x: Math.random() * width * 2,
        y: Math.random() * height * 2,
        color: Math.random() > 0.5 ? 0x00ff00 : 0xff0000,
        size: 5 + Math.random() * 10,
      });
    }
    return objects;
  });

  const [isDragging, setIsDragging] = useState(false);

  // Draw the background grid
  const drawBackground = useCallback((g: PIXI.Graphics) => {
    g.clear();

    // Background
    g.beginFill(0x2a2a2a);
    g.drawRect(0, 0, width, height);
    g.endFill();

    // Grid lines
    g.lineStyle(1, 0x404040, 0.5);
    const gridSize = 50;

    for (let x = 0; x <= width; x += gridSize) {
      g.moveTo(x, 0);
      g.lineTo(x, height);
    }

    for (let y = 0; y <= height; y += gridSize) {
      g.moveTo(0, y);
      g.lineTo(width, y);
    }

    // Border
    g.lineStyle(2, 0x666666, 1);
    g.drawRect(0, 0, width, height);
  }, [width, height]);

  // Draw map objects
  const drawObjects = useCallback((g: PIXI.Graphics) => {
    g.clear();

    mapObjects.forEach(obj => {
      g.beginFill(obj.color, 0.8);
      g.drawCircle(obj.x / 2, obj.y / 2, obj.size / 2);
      g.endFill();
    });
  }, [mapObjects]);

  // Draw camera viewport
  const drawViewport = useCallback((g: PIXI.Graphics) => {
    g.clear();

    const viewportWidth = width / cameraZoom;
    const viewportHeight = height / cameraZoom;

    // Semi-transparent overlay for area outside viewport
    g.beginFill(0x000000, 0.3);
    g.drawRect(0, 0, width, height);
    g.endFill();

    // Cut out the viewport area
    g.beginHole();
    g.drawRect(cameraX / 2, cameraY / 2, viewportWidth, viewportHeight);
    g.endHole();

    // Viewport border
    g.lineStyle(2, 0xffff00, 1);
    g.drawRect(cameraX / 2, cameraY / 2, viewportWidth, viewportHeight);
  }, [width, height, cameraX, cameraY, cameraZoom]);

  // Handle pointer events for dragging
  const handlePointerDown = useCallback((event: PIXI.FederatedPointerEvent) => {
    setIsDragging(true);
    if (onCameraMove) {
      const newX = event.global.x * 2;
      const newY = event.global.y * 2;
      onCameraMove(newX, newY);
    }
  }, [onCameraMove]);

  const handlePointerMove = useCallback((event: PIXI.FederatedPointerEvent) => {
    if (isDragging && onCameraMove) {
      const newX = Math.max(0, Math.min(event.global.x * 2, width * 2));
      const newY = Math.max(0, Math.min(event.global.y * 2, height * 2));
      onCameraMove(newX, newY);
    }
  }, [isDragging, onCameraMove, width, height]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <Stage
      width={width}
      height={height}
      options={{ backgroundColor: 0x1a1a1a, antialias: true }}
    >
      <Container
        interactive
        pointerdown={handlePointerDown}
        pointermove={handlePointerMove}
        pointerup={handlePointerUp}
        pointerupoutside={handlePointerUp}
      >
        {/* Background grid */}
        <Graphics draw={drawBackground} />

        {/* Map objects */}
        <Graphics draw={drawObjects} />

        {/* Camera viewport indicator */}
        <Graphics draw={drawViewport} />

        {/* Title */}
        <Text
          text="MINIMAP"
          x={10}
          y={10}
          style={
            new PIXI.TextStyle({
              fontSize: 14,
              fill: 0xffffff,
              fontWeight: 'bold',
            })
          }
        />
      </Container>
    </Stage>
  );
}
