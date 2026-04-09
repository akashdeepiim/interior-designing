'use client';
import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { Stage, Layer, Image as KonvaImage, Rect, Transformer, Group, Line, Text, Circle } from 'react-konva';
import useEditorStore from '@/store/useEditorStore';
import styles from './Editor.module.css';

const GRID_SIZE = 20;

const ROOM_COLORS = {
  'living-room': { fill: 'rgba(124,58,237,0.25)', stroke: '#7c3aed' },
  'bedroom': { fill: 'rgba(6,182,212,0.25)', stroke: '#06b6d4' },
  'kitchen': { fill: 'rgba(245,158,11,0.25)', stroke: '#f59e0b' },
  'bathroom': { fill: 'rgba(16,185,129,0.25)', stroke: '#10b981' },
  'dining-room': { fill: 'rgba(244,63,94,0.25)', stroke: '#f43f5e' },
  'office': { fill: 'rgba(139,92,246,0.25)', stroke: '#8b5cf6' },
  'hallway': { fill: 'rgba(156,163,175,0.2)', stroke: '#9ca3af' },
  'foyer': { fill: 'rgba(251,191,36,0.2)', stroke: '#fbbf24' },
  'balcony': { fill: 'rgba(34,211,238,0.2)', stroke: '#22d3ee' },
  'utility': { fill: 'rgba(168,162,158,0.2)', stroke: '#a8a29e' },
  'study': { fill: 'rgba(192,132,252,0.25)', stroke: '#c084fc' },
  'pooja': { fill: 'rgba(251,146,60,0.25)', stroke: '#fb923c' },
  'servant': { fill: 'rgba(148,163,184,0.2)', stroke: '#94a3b8' },
  'wash': { fill: 'rgba(56,189,248,0.2)', stroke: '#38bdf8' },
  'closet': { fill: 'rgba(209,213,219,0.2)', stroke: '#d1d5db' },
  'passage': { fill: 'rgba(180,180,180,0.15)', stroke: '#b4b4b4' },
  'terrace': { fill: 'rgba(34,211,238,0.15)', stroke: '#22d3ee' },
  default: { fill: 'rgba(255,255,255,0.15)', stroke: 'rgba(255,255,255,0.4)' },
};

function GridLayer({ width, height, visible }) {
  if (!visible) return null;
  const lines = [];
  for (let i = 0; i <= width; i += GRID_SIZE) {
    lines.push(<Line key={`v${i}`} points={[i, 0, i, height]} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />);
  }
  for (let j = 0; j <= height; j += GRID_SIZE) {
    lines.push(<Line key={`h${j}`} points={[0, j, width, j]} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />);
  }
  return <Layer listening={false}>{lines}</Layer>;
}

function RoomShape({ room, isSelected, onSelect, onUpdate }) {
  const shapeRef = useRef(null);
  const trRef = useRef(null);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current && !(room.points && room.points.length >= 3)) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected, room.points]);

  const roomType = room.type?.toLowerCase() || '';
  const colorKey = Object.keys(ROOM_COLORS).find((k) => roomType.includes(k)) || 'default';
  const { fill: fillColor, stroke: strokeColor } = ROOM_COLORS[colorKey];

  const hasPolygon = room.points && room.points.length >= 3;
  const flatPoints = useMemo(() => {
    if (!hasPolygon) return null;
    return room.points.flatMap((p) => [p.x, p.y]);
  }, [room.points, hasPolygon]);

  const labelPos = useMemo(() => {
    if (hasPolygon) {
      const cx = room.points.reduce((s, p) => s + p.x, 0) / room.points.length;
      const cy = room.points.reduce((s, p) => s + p.y, 0) / room.points.length;
      return { x: cx, y: cy };
    }
    return { x: (room.x || 0) + (room.width || 0) / 2, y: (room.y || 0) + (room.height || 0) / 2 };
  }, [room, hasPolygon]);

  const label = room.label || room.type || '';
  const fontSize = hasPolygon
    ? Math.max(9, Math.min(13, (room.width || 100) / 12))
    : Math.max(9, Math.min(14, (room.width || 100) / 10));
  const labelW = label.length * fontSize * 0.55 + 12;
  const labelH = fontSize + 8;

  const handleDragEnd = (e) => {
    const node = e.target;
    // We only process if the dragged node is the main shape (Line or Rect)
    if (node.name() === 'roomShape') {
      const dx = node.x();
      const dy = node.y();
      if (hasPolygon) {
        const newPts = room.points.map((p) => ({ x: p.x + dx, y: p.y + dy }));
        onUpdate({ points: newPts });
      } else {
        onUpdate({ x: room.x + dx, y: room.y + dy });
      }
      node.x(0);
      node.y(0);
    }
  };

  const handleTransformEnd = (e) => {
    const node = shapeRef.current;
    if (node) {
      const scaleX = node.scaleX();
      const scaleY = node.scaleY();
      node.scaleX(1);
      node.scaleY(1);
      onUpdate({
        x: node.x(),
        y: node.y(),
        width: Math.max(5, node.width() * scaleX),
        height: Math.max(5, node.height() * scaleY),
      });
    }
  };

  return (
    <>
      <Group>
        {hasPolygon ? (
          <Line
            name="roomShape"
            points={flatPoints}
            fill={fillColor}
            stroke={isSelected ? '#7c3aed' : strokeColor}
            strokeWidth={isSelected ? 2.5 : 1.5}
            closed
            draggable
            onClick={onSelect}
            onTap={onSelect}
            onDragEnd={handleDragEnd}
          />
        ) : (
          <Rect
            name="roomShape"
            ref={shapeRef}
            x={room.x}
            y={room.y}
            width={room.width}
            height={room.height}
            fill={fillColor}
            stroke={isSelected ? '#7c3aed' : strokeColor}
            strokeWidth={isSelected ? 2.5 : 1.5}
            cornerRadius={2}
            draggable
            onClick={onSelect}
            onTap={onSelect}
            onDragEnd={handleDragEnd}
            onTransformEnd={handleTransformEnd}
          />
        )}

        <Rect
          x={labelPos.x - labelW / 2}
          y={labelPos.y - labelH / 2}
          width={labelW}
          height={labelH}
          fill="rgba(0,0,0,0.6)"
          cornerRadius={4}
          listening={false}
        />
        <Text
          x={labelPos.x - labelW / 2 + 6}
          y={labelPos.y - fontSize / 2}
          text={label}
          fontSize={fontSize}
          fill="rgba(255,255,255,0.95)"
          fontFamily="Inter"
          fontStyle="600"
          listening={false}
        />

        {(room.doors || []).map((door, i) => (
          <Group key={`door-${i}`}>
            <Rect x={door.x - (door.width || 12) / 2} y={door.y - 3} width={door.width || 12} height={6} fill="#10b981" cornerRadius={2} listening={false} />
            <Rect x={door.x - 2} y={door.y - 2} width={4} height={4} fill="#059669" cornerRadius={1} listening={false} />
          </Group>
        ))}

        {(room.windows || []).map((win, i) => (
          <Group key={`win-${i}`}>
            <Line points={[win.x - (win.width || 15) / 2, win.y, win.x + (win.width || 15) / 2, win.y]} stroke="#38bdf8" strokeWidth={5} dash={[6, 4]} listening={false} />
          </Group>
        ))}
      </Group>

      {isSelected && !hasPolygon && <Transformer ref={trRef} rotateEnabled={false} borderStroke="#7c3aed" anchorFill="#7c3aed" anchorStroke="#5b21b6" />}

      {isSelected && hasPolygon && room.points.map((pt, i) => (
        <Circle
          key={`vertex-${i}`}
          x={pt.x}
          y={pt.y}
          radius={6}
          fill="#7c3aed"
          stroke="#ffffff"
          strokeWidth={2}
          draggable
          onDragMove={(e) => {
            const newPoints = [...room.points];
            newPoints[i] = { x: e.target.x(), y: e.target.y() };
            onUpdate({ points: newPoints });
          }}
          // prevent stage dragging when interacting with vertex
          onDragStart={(e) => e.cancelBubble = true}
        />
      ))}
    </>
  );
}

export default function Canvas2D() {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  const { floorPlanImage, rooms, walls, doors, windows, selectedRoom, zoom, panOffset, gridVisible, selectedTool } = useEditorStore();
  const { setSelectedRoom, updateRoom, addRoom, setZoom, setPanOffset } = useEditorStore();

  const [bgImage, setBgImage] = useState(null);

  useEffect(() => {
    if (!floorPlanImage) return;
    const img = new window.Image();
    img.onload = () => setBgImage(img);
    img.src = floorPlanImage;
  }, [floorPlanImage]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setDimensions({ width, height });
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleWheel = useCallback((e) => {
    e.evt.preventDefault();
    const scaleBy = 1.05;
    const newZoom = e.evt.deltaY > 0 ? zoom / scaleBy : zoom * scaleBy;
    setZoom(newZoom);
  }, [zoom, setZoom]);

  const handleStageClick = useCallback((e) => {
    if (selectedTool === 'select') {
      if (e.target === e.target.getStage()) setSelectedRoom(null);
      return;
    }
    if (selectedTool === 'rectangle') {
      const pointer = e.target.getStage().getPointerPosition();
      addRoom({
        type: 'living-room',
        label: 'New Room',
        x: pointer.x / zoom - panOffset.x,
        y: pointer.y / zoom - panOffset.y,
        width: 120,
        height: 100,
      });
    }
  }, [selectedTool, zoom, panOffset, addRoom, setSelectedRoom]);

  return (
    <div ref={containerRef} className={styles.canvasArea}>
      <Stage
        width={dimensions.width}
        height={dimensions.height}
        scaleX={zoom}
        scaleY={zoom}
        x={panOffset.x * zoom}
        y={panOffset.y * zoom}
        draggable={selectedTool === 'select'}
        onWheel={handleWheel}
        onClick={handleStageClick}
        onTap={handleStageClick}
        onDragEnd={(e) => {
          if (e.target === e.target.getStage()) {
            setPanOffset({ x: e.target.x() / zoom, y: e.target.y() / zoom });
          }
        }}
      >
        <GridLayer width={dimensions.width / zoom + 200} height={dimensions.height / zoom + 200} visible={gridVisible} />

        <Layer>
          {bgImage && (
            <KonvaImage
              image={bgImage}
              width={bgImage.naturalWidth}
              height={bgImage.naturalHeight}
              opacity={0.7}
            />
          )}
        </Layer>

        <Layer>
          {rooms.map((room) => (
            <RoomShape
              key={room.id}
              room={room}
              isSelected={selectedRoom === room.id}
              onSelect={() => setSelectedRoom(room.id)}
              onUpdate={(updates) => updateRoom(room.id, updates)}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
}
