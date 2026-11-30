import React from 'react';
import { TerrainType } from '../../types/village';

interface TerrainTileSvgProps {
  terrain: TerrainType;
  elevation: number;
  width?: number; // default 72
  height?: number; // default 36
  isHovered?: boolean;
  isSelected?: boolean;
}

export const TerrainTileSvg: React.FC<TerrainTileSvgProps> = ({
  terrain,
  elevation,
  width = 72,
  height = 36,
  isHovered = false,
  isSelected = false,
}) => {
  const halfW = width / 2;
  const halfH = height / 2;
  // Cliff depth in px
  const cliffHeight = 14 + elevation * 10;

  // Vibrant Pixel-Art Farming RPG Color Tokens
  // Fresh grass: #75D94B, Bright spring: #55C83F, Leaf green: #319447, Deep forest: #185B38
  let topFill = '#75D94B'; // Fresh grass green
  let topHighlight = '#9BF075';
  let topShadow = '#55C83F';
  let sideLeftFill = '#319447'; // Grass rim overhang
  let sideRightFill = '#185B38'; // Shadowed rim
  let dirtBaseLeft = '#98613C'; // Warm earth brown cliff
  let dirtBaseRight = '#7A4C2E'; // Earth cliff right

  if (terrain === 'path') {
    // Pale stone / warm cream stone pavers (Reference 1 & 2)
    topFill = '#FFF1C9';
    topHighlight = '#FFFDF5';
    topShadow = '#E9E0B4';
    sideLeftFill = '#D4C896';
    sideRightFill = '#B8AA76';
    dirtBaseLeft = '#98613C';
    dirtBaseRight = '#7A4C2E';
  } else if (terrain === 'water') {
    // Clear soft sky blue & water blue (Reference 3)
    topFill = '#78D5F0';
    topHighlight = '#BAE6FD';
    topShadow = '#39B9D0';
    sideLeftFill = '#0284C7';
    sideRightFill = '#0369A1';
    dirtBaseLeft = '#0F4C6E';
    dirtBaseRight = '#082F49';
  } else if (terrain === 'farmland') {
    // Rich dark fertile soil with visible furrows (Reference 3)
    topFill = '#5C2438';
    topHighlight = '#78354A';
    topShadow = '#4A1D2E';
    sideLeftFill = '#4A1D2E';
    sideRightFill = '#3A1523';
    dirtBaseLeft = '#98613C';
    dirtBaseRight = '#7A4C2E';
  } else if (terrain === 'sand') {
    // Warm sunlit sand
    topFill = '#FFE4A0';
    topHighlight = '#FFF1C9';
    topShadow = '#FFD34F';
    sideLeftFill = '#E0A838';
    sideRightFill = '#C48A20';
  }

  return (
    <svg
      width={width}
      height={height + cliffHeight}
      viewBox={`0 0 ${width} ${height + cliffHeight}`}
      className="pixel-art pointer-events-none select-none overflow-visible"
      style={{ shapeRendering: 'crispEdges' }}
    >
      {/* 3D Left Cliff Face (Earth Base) */}
      <polygon
        points={`0,${halfH} ${halfW},${height} ${halfW},${height + cliffHeight} 0,${halfH + cliffHeight}`}
        fill={dirtBaseLeft}
      />
      {/* 3D Left Cliff Overhang Rim */}
      <polygon
        points={`0,${halfH} ${halfW},${height} ${halfW},${height + 5} 0,${halfH + 5}`}
        fill={sideLeftFill}
      />

      {/* 3D Right Cliff Face (In Shadow) */}
      <polygon
        points={`${halfW},${height} ${width},${halfH} ${width},${halfH + cliffHeight} ${halfW},${height + cliffHeight}`}
        fill={dirtBaseRight}
      />
      {/* 3D Right Cliff Overhang Rim */}
      <polygon
        points={`${halfW},${height} ${width},${halfH} ${width},${halfH + 5} ${halfW},${height + 5}`}
        fill={sideRightFill}
      />

      {/* Dark Pixel Edge Outlines on 3D Base */}
      <line x1="0" y1={halfH + cliffHeight} x2={halfW} y2={height + cliffHeight} stroke="#253D2C" strokeWidth="1" />
      <line x1={halfW} y1={height + cliffHeight} x2={width} y2={halfH + cliffHeight} stroke="#253D2C" strokeWidth="1" />
      <line x1={halfW} y1={height} x2={halfW} y2={height + cliffHeight} stroke="#253D2C" strokeWidth="0.75" />

      {/* Isometric Diamond Top Surface */}
      <polygon
        points={`${halfW},0 ${width},${halfH} ${halfW},${height} 0,${halfH}`}
        fill={topFill}
        stroke={isSelected ? '#FFD34F' : isHovered ? '#FFFFFF' : '#253D2C'}
        strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 0.8}
      />

      {/* Detailed Environmental Pixel Art Textures */}
      {terrain === 'grass' && (
        <g>
          {/* Subtle grass blade shading */}
          <rect x={halfW - 12} y={halfH - 2} width="2" height="2" fill={topShadow} />
          <rect x={halfW + 10} y={halfH + 2} width="2" height="2" fill={topShadow} />
          <rect x={halfW - 2} y={halfH + 5} width="2" height="2" fill={topShadow} />
          <rect x={halfW + 6} y={halfH - 4} width="2" height="2" fill={topHighlight} />
          <rect x={halfW - 8} y={halfH + 2} width="2" height="2" fill={topHighlight} />

          {/* Cheerful Daisy / Chamomile Flower Tuft (White petals with Sunflower Yellow center) */}
          <g transform={`translate(${halfW - 6}, ${halfH - 5})`}>
            <rect x="1" y="0" width="2" height="1" fill="#FFFFFF" />
            <rect x="0" y="1" width="1" height="2" fill="#FFFFFF" />
            <rect x="3" y="1" width="1" height="2" fill="#FFFFFF" />
            <rect x="1" y="3" width="2" height="1" fill="#FFFFFF" />
            <rect x="1" y="1" width="2" height="2" fill="#FFD34F" />
          </g>

          {/* Occasional second tiny yellow buttercup blossom */}
          <g transform={`translate(${halfW + 8}, ${halfH + 3})`}>
            <rect x="0" y="0" width="2" height="2" fill="#FFD34F" />
            <rect x="1" y="2" width="1" height="1" fill="#319447" />
          </g>
        </g>
      )}

      {terrain === 'path' && (
        <g>
          {/* Stone paver grid joint lines (Reference 1 & 2 neat stone paths) */}
          <line x1={halfW - 14} y1={halfH} x2={halfW + 14} y2={halfH} stroke="#E9E0B4" strokeWidth="1" opacity="0.9" />
          <line x1={halfW} y1={halfH - 7} x2={halfW} y2={halfH + 7} stroke="#E9E0B4" strokeWidth="1" opacity="0.9" />
          {/* Stone flecks */}
          <rect x={halfW - 8} y={halfH - 4} width="2" height="1.5" fill="#D4C896" />
          <rect x={halfW + 5} y={halfH + 3} width="2" height="1.5" fill="#D4C896" />
          <rect x={halfW - 4} y={halfH + 4} width="1.5" height="1.5" fill="#FFFFFF" />
          <rect x={halfW + 7} y={halfH - 3} width="1.5" height="1.5" fill="#FFFFFF" />
        </g>
      )}

      {terrain === 'water' && (
        <g>
          {/* Sparkling ripples & wave highlights (Reference 3 well water) */}
          <rect x={halfW - 10} y={halfH - 2} width="8" height="1.5" fill="#FFFFFF" opacity="0.9" />
          <rect x={halfW + 2} y={halfH + 3} width="8" height="1.5" fill="#FFFFFF" opacity="0.9" />
          <rect x={halfW - 4} y={halfH - 5} width="4" height="1" fill="#BAE6FD" />
          <rect x={halfW + 6} y={halfH - 1} width="5" height="1" fill="#BAE6FD" />
          <rect x={halfW - 12} y={halfH + 4} width="6" height="1" fill="#39B9D0" />
        </g>
      )}

      {terrain === 'farmland' && (
        <g>
          {/* Visible rich tilled furrow rows (Reference 3) */}
          <line x1={halfW - 16} y1={halfH - 4} x2={halfW + 16} y2={halfH - 4} stroke="#4A1D2E" strokeWidth="1.5" />
          <line x1={halfW - 18} y1={halfH} x2={halfW + 18} y2={halfH} stroke="#4A1D2E" strokeWidth="1.5" />
          <line x1={halfW - 16} y1={halfH + 4} x2={halfW + 16} y2={halfH + 4} stroke="#4A1D2E" strokeWidth="1.5" />
          {/* Little green sprout shoots emerging from fertile soil */}
          <rect x={halfW - 10} y={halfH - 6} width="2" height="2" fill="#75D94B" />
          <rect x={halfW + 2} y={halfH - 6} width="2" height="2" fill="#55C83F" />
          <rect x={halfW - 4} y={halfH - 2} width="2" height="2" fill="#75D94B" />
          <rect x={halfW + 8} y={halfH - 2} width="2" height="2" fill="#55C83F" />
          <rect x={halfW - 8} y={halfH + 2} width="2" height="2" fill="#75D94B" />
        </g>
      )}

      {terrain === 'sand' && (
        <g opacity="0.9">
          <rect x={halfW - 6} y={halfH - 2} width="2" height="1.5" fill="#FFD34F" />
          <rect x={halfW + 8} y={halfH + 2} width="2" height="1.5" fill="#FFD34F" />
          <rect x={halfW - 2} y={halfH + 4} width="2" height="1.5" fill="#FFF1C9" />
        </g>
      )}
    </svg>
  );
};
