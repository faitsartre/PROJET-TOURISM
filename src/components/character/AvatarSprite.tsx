import React from 'react';
import { AvatarId } from '../../types/game';
import { AVATARS_LIST } from '../../data/avatarsData';

interface AvatarSpriteProps {
  avatarId: AvatarId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  customOutfitColor?: string;
  isAnimated?: boolean;
  className?: string;
}

export const AvatarSprite: React.FC<AvatarSpriteProps> = ({
  avatarId,
  size = 'md',
  customOutfitColor,
  isAnimated = false,
  className = '',
}) => {
  const meta = AVATARS_LIST.find((a) => a.id === avatarId) || AVATARS_LIST[0];
  const outfitColor = customOutfitColor || meta.primaryColor;

  const sizeDimensions = {
    sm: { w: 28, h: 32 },
    md: { w: 48, h: 54 },
    lg: { w: 80, h: 92 },
    xl: { w: 128, h: 144 },
  }[size];

  const renderHeadwear = () => {
    switch (meta.hatType) {
      case 'caping':
        return (
          // Indonesian conical caping hat
          <g>
            <polygon points="4,11 16,1 28,11" fill="#ca8a04" stroke="#854d0e" strokeWidth="1" />
            <polygon points="6,11 16,3 26,11" fill="#eab308" />
            <line x1="16" y1="3" x2="16" y2="11" stroke="#a16207" strokeWidth="1" />
          </g>
        );

      case 'sanggul':
        return (
          // Elegant traditional hair bun & jasmine flower pin
          <g>
            <circle cx="16" cy="5" r="4.5" fill="#18181b" />
            <circle cx="21" cy="6" r="2" fill="#f8fafc" />
            <circle cx="21" cy="6" r="1" fill="#fbbf24" />
          </g>
        );

      case 'headband':
        return (
          // Mountaineer hiker bandana
          <g>
            <rect x="10" y="6" width="12" height="3" fill="#ea580c" />
            <polygon points="8,7 10,6 10,9" fill="#c2410c" />
            <polygon points="22,6 24,7 22,9" fill="#c2410c" />
          </g>
        );

      case 'strawhat':
        return (
          // Wide straw gardener hat with green ribbon
          <g>
            <ellipse cx="16" cy="7" rx="11" ry="3.5" fill="#eab308" stroke="#a16207" strokeWidth="0.8" />
            <rect x="11" y="3" width="10" height="4" fill="#ca8a04" rx="1" />
            <rect x="11" y="6" width="10" height="1.5" fill="#15803d" />
          </g>
        );

      case 'beret':
        return (
          // Vintage photographer beret
          <g>
            <ellipse cx="17" cy="5" rx="7" ry="3.5" fill="#4c1d95" />
            <rect x="16" y="2" width="2" height="2" fill="#7c3aed" />
          </g>
        );

      case 'hood':
        return (
          // Cozy traveler scarf & hood
          <g>
            <path d="M 9 9 Q 16 3 23 9" fill="none" stroke="#ea580c" strokeWidth="3" />
            <rect x="10" y="16" width="12" height="3" fill="#ea580c" rx="1" />
            <rect x="18" y="18" width="4" height="4" fill="#c2410c" />
          </g>
        );

      case 'blangkon':
        return (
          // Traditional Javanese blangkon with back bun (mondholan)
          <g>
            <path d="M 10 9 Q 16 4 22 9 Z" fill="#78350f" />
            <rect x="10" y="7" width="12" height="2.5" fill="#92400e" />
            {/* Mondholan knob at the back */}
            <circle cx="21" cy="9" r="2" fill="#451a03" />
          </g>
        );

      case 'cat_ears':
        return (
          // Cute cat-ear headband inspired by Si Manis mascot
          <g>
            <polygon points="10,6 12,2 14,6" fill="#f43f5e" stroke="#9f1239" strokeWidth="0.8" />
            <polygon points="18,6 20,2 22,6" fill="#f43f5e" stroke="#9f1239" strokeWidth="0.8" />
            <polygon points="11,5 12,3 13,5" fill="#fecdd3" />
            <polygon points="19,5 20,3 21,5" fill="#fecdd3" />
            <path d="M 10 7 Q 16 5 22 7" fill="none" stroke="#e11d48" strokeWidth="1.2" />
          </g>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${isAnimated ? 'animate-bounce' : ''} ${className}`}
      style={{
        width: `${sizeDimensions.w}px`,
        height: `${sizeDimensions.h}px`,
      }}
    >
      <svg
        viewBox="0 0 32 36"
        width={sizeDimensions.w}
        height={sizeDimensions.h}
        className="pixel-art overflow-visible"
        style={{ shapeRendering: 'crispEdges' }}
      >
        {/* Shadow */}
        <ellipse cx="16" cy="33" rx="8" ry="2.5" fill="#0f172a" opacity="0.3" />

        {/* Legs / Boots */}
        <rect x="12" y="26" width="3" height="7" fill="#1e293b" />
        <rect x="17" y="26" width="3" height="7" fill="#1e293b" />
        {/* Shoes */}
        <rect x="11" y="31" width="4" height="2.5" fill="#0f172a" />
        <rect x="17" y="31" width="4" height="2.5" fill="#0f172a" />

        {/* Body / Torso Shirt (Uses Custom or Primary Outfit Color) */}
        <rect x="11" y="16" width="10" height="11" fill={outfitColor} rx="1" />
        {/* Secondary shirt accent / belt */}
        <rect x="11" y="24" width="10" height="2" fill="#334155" />
        <rect x="15" y="24" width="2" height="2" fill="#fbbf24" />

        {/* Arms */}
        <rect x="9" y="17" width="2.5" height="7" fill={outfitColor} />
        <rect x="20.5" y="17" width="2.5" height="7" fill={outfitColor} />
        {/* Hands */}
        <rect x="9" y="23" width="2.5" height="2.5" fill="#fed7aa" />
        <rect x="20.5" y="23" width="2.5" height="2.5" fill="#fed7aa" />

        {/* Head */}
        <rect x="11" y="8" width="10" height="9" fill="#fed7aa" rx="1.5" />

        {/* Hair Base */}
        <rect x="10.5" y="6" width="11" height="4" fill="#18181b" rx="1" />
        <rect x="10" y="8" width="2" height="4" fill="#18181b" />
        <rect x="20" y="8" width="2" height="4" fill="#18181b" />

        {/* Eyes (Pixel Black Dots) */}
        <rect x="13" y="11" width="1.8" height="2.2" fill="#09090b" />
        <rect x="17.2" y="11" width="1.8" height="2.2" fill="#09090b" />
        {/* Eye Shine */}
        <rect x="13.2" y="11" width="0.8" height="0.8" fill="#ffffff" />
        <rect x="17.4" y="11" width="0.8" height="0.8" fill="#ffffff" />

        {/* Cheeks Blush */}
        <rect x="12" y="13.2" width="1.5" height="1" fill="#f43f5e" opacity="0.6" />
        <rect x="18.5" y="13.2" width="1.5" height="1" fill="#f43f5e" opacity="0.6" />

        {/* Smile */}
        <rect x="15" y="14" width="2" height="0.8" fill="#e11d48" />

        {/* Headwear / Hair Accessory */}
        {renderHeadwear()}
      </svg>
    </div>
  );
};
