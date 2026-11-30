import React from 'react';
import { ObjectId } from '../../types/village';

interface VillageObjectSvgProps {
  type: ObjectId;
  rotation?: number; // 0 or 1
}

export const VillageObjectSvg: React.FC<VillageObjectSvgProps> = ({
  type,
  rotation = 0,
}) => {
  const isFlipped = rotation % 2 === 1;

  const renderContent = () => {
    switch (type) {
      // 1. Kebun Salak Pondoh (Gabugan specialty)
      case 'kebun_salak':
        return (
          <svg width="76" height="66" viewBox="0 0 76 66" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Rich dark soil mound */}
            <ellipse cx="38" cy="56" rx="28" ry="8" fill="#4A1D2E" opacity="0.65" />
            <polygon points="38,44 66,54 38,62 10,54" fill="#5C2438" />

            {/* Clusters of Salak Pondoh fruits (Warm golden-brown snakeskin scales with golden speckles) */}
            <circle cx="28" cy="49" r="4.5" fill="#78350F" stroke="#253D2C" strokeWidth="1" />
            <circle cx="35" cy="46" r="5" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
            <circle cx="43" cy="48" r="4.5" fill="#78350F" stroke="#253D2C" strokeWidth="1" />
            <circle cx="36" cy="52" r="4" fill="#B45309" stroke="#253D2C" strokeWidth="1" />
            {/* Golden fruit highlight scales */}
            <rect x="34" y="45" width="2" height="2" fill="#FFD34F" />
            <rect x="27" y="48" width="1.5" height="1.5" fill="#FFD34F" />
            <rect x="42" y="47" width="1.5" height="1.5" fill="#FFD34F" />

            {/* Vibrant palm fronds radiating upwards (Layered fresh greens) */}
            <path d="M 38 44 Q 22 30 8 28" stroke="#185B38" strokeWidth="3.5" fill="none" />
            <path d="M 38 44 Q 18 38 6 44" stroke="#319447" strokeWidth="3" fill="none" />
            <path d="M 38 44 Q 28 16 22 8" stroke="#55C83F" strokeWidth="3.5" fill="none" />
            <path d="M 38 44 Q 48 16 54 8" stroke="#319447" strokeWidth="3.5" fill="none" />
            <path d="M 38 44 Q 54 30 68 28" stroke="#55C83F" strokeWidth="3.5" fill="none" />
            <path d="M 38 44 Q 58 38 70 44" stroke="#75D94B" strokeWidth="3" fill="none" />
            {/* Frond leaflets highlights */}
            <rect x="18" y="24" width="4" height="2" fill="#75D94B" />
            <rect x="50" y="22" width="4" height="2" fill="#75D94B" />
            <rect x="34" y="12" width="3" height="4" fill="#9BF075" />
            <rect x="23" y="10" width="3" height="3" fill="#FFD34F" />
          </svg>
        );

      // 2. Glamping Tent (Pengilon Edupark specialty)
      case 'glamping_tent':
        return (
          <svg width="82" height="76" viewBox="0 0 82 76" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Raised warm wooden deck */}
            <polygon points="41,52 76,64 41,74 6,64" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
            <polygon points="6,64 41,74 41,77 6,67" fill="#7A4C2E" />
            <polygon points="41,74 76,64 76,67 41,77" fill="#582F0E" />

            {/* A-frame Canvas Glamping Tent in Warm Cream #FFF1C9 */}
            {/* Left canvas wall */}
            <polygon points="20,56 41,16 41,60" fill="#FFF1C9" />
            {/* Right canvas wall */}
            <polygon points="41,16 62,56 41,60" fill="#E9E0B4" />
            {/* Rear shadow */}
            <polygon points="41,16 62,56 72,50 50,14" fill="#D8CD98" opacity="0.8" />

            {/* Wooden frame beams */}
            <line x1="20" y1="56" x2="41" y2="16" stroke="#253D2C" strokeWidth="2.5" />
            <line x1="62" y1="56" x2="41" y2="16" stroke="#253D2C" strokeWidth="2.5" />
            <line x1="41" y1="16" x2="41" y2="60" stroke="#7A4C2E" strokeWidth="2" />

            {/* Cozy open tent doorway */}
            <polygon points="33,58 41,28 49,58" fill="#253D2C" />
            {/* Interior warm sunflower light glow */}
            <rect x="37" y="44" width="8" height="12" fill="#FFD34F" opacity="0.9" />

            {/* Cheerful bunting flags: coral, sunflower, soft sky blue */}
            <polygon points="26,38 31,43 31,38" fill="#F07870" />
            <polygon points="31,38 36,43 36,38" fill="#FFD34F" />
            <polygon points="46,38 51,43 51,38" fill="#78D5F0" />
            <polygon points="51,38 56,43 56,38" fill="#F07870" />

            {/* Warm entrance lantern */}
            <rect x="40" y="22" width="2" height="4" fill="#FFD34F" />
            <circle cx="41" cy="24" r="3.5" fill="#FFD34F" opacity="0.5" />
          </svg>
        );

      // 3. Kolam Renang (Pengilon Edupark recreation pool)
      case 'kolam_renang':
        return (
          <svg width="86" height="58" viewBox="0 0 86 58" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Warm cream stone coping pavers #FFF1C9 */}
            <polygon points="43,12 80,26 43,44 6,26" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="6,26 43,44 43,48 6,30" fill="#E9E0B4" />
            <polygon points="43,44 80,26 80,30 43,48" fill="#D4C896" />

            {/* Clear sparkling turquoise swimming water in Sky Blue #78D5F0 & Water Blue #39B9D0 */}
            <polygon points="43,16 74,28 43,42 12,28" fill="#39B9D0" />
            <polygon points="43,18 72,28 43,40 14,28" fill="#78D5F0" />
            <polygon points="43,20 68,28 43,38 18,28" fill="#BAE6FD" opacity="0.9" />

            {/* Water ripples and sparkle highlights */}
            <rect x="34" y="24" width="10" height="1.5" fill="#FFFFFF" opacity="0.9" />
            <rect x="48" y="30" width="12" height="1.5" fill="#FFFFFF" opacity="0.9" />
            <rect x="22" y="30" width="8" height="1.5" fill="#FFFFFF" opacity="0.85" />

            {/* Stainless steel ladder */}
            <rect x="60" y="20" width="2" height="10" fill="#94A3B8" />
            <rect x="64" y="22" width="2" height="10" fill="#94A3B8" />
            <line x1="60" y1="23" x2="66" y2="23" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="60" y1="26" x2="66" y2="26" stroke="#FFFFFF" strokeWidth="1" />

            {/* Coral red lifebuoy with white stripes */}
            <circle cx="20" cy="24" r="4" fill="#F07870" stroke="#253D2C" strokeWidth="0.8" />
            <circle cx="20" cy="24" r="2" fill="#78D5F0" />
            <rect x="19" y="20" width="2" height="1.5" fill="#FFFFFF" />
            <rect x="19" y="26.5" width="2" height="1.5" fill="#FFFFFF" />
          </svg>
        );

      // 4. Cafe & Resto Highland (Pengilon Edupark)
      case 'cafe_edupark':
        return (
          <svg width="84" height="74" viewBox="0 0 84 74" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Terrace deck in warm wood #98613C */}
            <polygon points="42,52 76,64 42,74 8,64" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
            <polygon points="8,64 42,74 42,77 8,67" fill="#7A4C2E" />
            <polygon points="42,74 76,64 76,67 42,77" fill="#582F0E" />

            {/* Modern highland timber cabin walls */}
            <polygon points="18,50 42,58 42,34 18,28" fill="#98613C" />
            <polygon points="42,58 66,50 66,28 42,34" fill="#7A4C2E" />

            {/* Glass picture windows in Soft Sky Blue #78D5F0 */}
            <polygon points="22,46 38,52 38,38 22,34" fill="#78D5F0" opacity="0.85" stroke="#253D2C" strokeWidth="0.8" />
            <polygon points="46,51 61,46 61,34 46,38" fill="#78D5F0" opacity="0.85" stroke="#253D2C" strokeWidth="0.8" />

            {/* Terracotta tiled sloped shed roof #D96546 with dark outline */}
            <polygon points="12,32 42,44 72,32 42,16" fill="#D96546" stroke="#253D2C" strokeWidth="1" />
            <polygon points="12,32 42,44 42,47 12,35" fill="#B8492C" />
            <polygon points="42,44 72,32 72,35 42,47" fill="#8C3018" />

            {/* Sunflower Yellow Cafe Signboard with Coffee Cup */}
            <rect x="30" y="20" width="24" height="9" fill="#FFD34F" stroke="#253D2C" strokeWidth="1.2" rx="1" />
            <text x="42" y="26.5" fontSize="5" fontWeight="bold" fill="#253D2C" textAnchor="middle" fontFamily="monospace">CAFE ☕</text>

            {/* Coral red bistro sun umbrella & table */}
            <polygon points="64,42 74,46 64,50 54,46" fill="#F07870" stroke="#253D2C" strokeWidth="0.8" />
            <line x1="64" y1="46" x2="64" y2="60" stroke="#253D2C" strokeWidth="1.5" />
          </svg>
        );

      // 5. Gardu Pandang Sumbing (Pengilon Edupark scenic lookout)
      case 'gardu_pandang':
        return (
          <svg width="78" height="80" viewBox="0 0 78 80" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Ground anchor */}
            <polygon points="39,64 66,72 39,80 12,72" fill="#E9E0B4" opacity="0.8" />

            {/* 4 tall sturdy wooden stilts in Warm Wood #98613C */}
            <rect x="18" y="40" width="3.5" height="34" fill="#98613C" stroke="#253D2C" strokeWidth="0.5" />
            <rect x="33" y="46" width="3.5" height="30" fill="#98613C" stroke="#253D2C" strokeWidth="0.5" />
            <rect x="43" y="46" width="3.5" height="30" fill="#7A4C2E" stroke="#253D2C" strokeWidth="0.5" />
            <rect x="58" y="40" width="3.5" height="34" fill="#7A4C2E" stroke="#253D2C" strokeWidth="0.5" />

            {/* Cross bracing beams */}
            <line x1="20" y1="44" x2="35" y2="70" stroke="#FFD34F" strokeWidth="1.5" />
            <line x1="45" y1="44" x2="60" y2="70" stroke="#FFD34F" strokeWidth="1.5" />

            {/* Elevated observation platform deck */}
            <polygon points="39,36 70,46 39,56 8,46" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="8,46 39,56 39,59 8,49" fill="#E9E0B4" />
            <polygon points="39,56 70,46 70,49 39,59" fill="#D4C896" />

            {/* Safety wooden railings */}
            <line x1="12" y1="38" x2="39" y2="47" stroke="#98613C" strokeWidth="2" />
            <line x1="39" y1="47" x2="66" y2="38" stroke="#98613C" strokeWidth="2" />
            <rect x="14" y="40" width="2" height="7" fill="#253D2C" />
            <rect x="38" y="48" width="2" height="7" fill="#253D2C" />
            <rect x="63" y="40" width="2" height="7" fill="#253D2C" />

            {/* Sky blue mountain telescope */}
            <line x1="36" y1="40" x2="26" y2="30" stroke="#78D5F0" strokeWidth="3" />
            <line x1="36" y1="40" x2="36" y2="48" stroke="#253D2C" strokeWidth="1.5" />

            {/* Leaf green roof awning #319447 */}
            <polygon points="12,24 39,32 66,24 39,14" fill="#319447" stroke="#253D2C" strokeWidth="1" />
            <polygon points="12,24 39,32 39,35 12,27" fill="#185B38" />
          </svg>
        );

      // 6. Area Gamelan & Karawitan (Gabugan cultural specialty)
      case 'area_gamelan':
        return (
          <svg width="86" height="74" viewBox="0 0 86 74" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Terracotta floor platform #D96546 */}
            <polygon points="43,52 76,63 43,74 10,63" fill="#D96546" stroke="#253D2C" strokeWidth="1" />
            <polygon points="10,63 43,74 43,77 10,66" fill="#B8492C" />
            <polygon points="43,74 76,63 76,66 43,77" fill="#8C3018" />

            {/* Teak posts in warm wood #98613C */}
            <rect x="16" y="28" width="3.5" height="36" fill="#98613C" />
            <rect x="67" y="28" width="3.5" height="36" fill="#7A4C2E" />
            <rect x="35" y="32" width="3.5" height="36" fill="#98613C" />
            <rect x="52" y="32" width="3.5" height="36" fill="#7A4C2E" />

            {/* Golden Bronze Gong Ageng hanging on carved frame #FFD34F */}
            <rect x="22" y="38" width="16" height="2.5" fill="#98613C" />
            <line x1="25" y1="40" x2="27" y2="46" stroke="#FFD34F" strokeWidth="1" />
            <line x1="35" y1="40" x2="33" y2="46" stroke="#FFD34F" strokeWidth="1" />
            <circle cx="30" cy="50" r="6.5" fill="#FFD34F" stroke="#98613C" strokeWidth="1.5" />
            <circle cx="30" cy="50" r="2.5" fill="#B45309" />

            {/* Saron / Metallophone instrument bench with golden bronze keys */}
            <polygon points="43,52 64,45 64,49 43,56" fill="#98613C" stroke="#253D2C" strokeWidth="0.8" />
            {[46, 49, 52, 55, 58].map((x, i) => (
              <rect key={i} x={x} y={46 + i * 1.5} width="2.5" height="4.5" fill="#FFD34F" stroke="#B45309" strokeWidth="0.5" />
            ))}

            {/* Joglo pavilion tiered roof in Terracotta #D96546 with dark outlines */}
            <polygon points="8,28 43,40 78,28 43,12" fill="#D96546" stroke="#253D2C" strokeWidth="1" />
            <polygon points="8,28 43,40 43,43 8,31" fill="#B8492C" />
            <polygon points="43,40 78,28 78,31 43,43" fill="#8C3018" />
            <polygon points="26,16 43,22 60,16 43,8" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />
          </svg>
        );

      // 7. Lokakarya Batik & Pewarna Alami (Gabugan artisan specialty)
      case 'lokakarya_batik':
        return (
          <svg width="82" height="72" viewBox="0 0 82 72" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Warm wood shed platform #98613C */}
            <polygon points="41,50 74,61 41,72 8,61" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="8,61 41,72 41,75 8,64" fill="#E9E0B4" />
            <polygon points="41,72 74,61 74,64 41,75" fill="#D4C896" />

            {/* Warm woven bamboo walls #FFE4A0 */}
            <polygon points="16,50 41,58 41,36 16,29" fill="#FFF1C9" />
            <polygon points="41,58 66,50 66,29 41,36" fill="#FFE4A0" />

            {/* Vibrant drying batik fabrics (Sky Blue & Coral Red) */}
            <rect x="20" y="38" width="7" height="16" fill="#78D5F0" stroke="#253D2C" strokeWidth="0.8" />
            <circle cx="23.5" cy="42" r="1.5" fill="#FFD34F" />
            <circle cx="23.5" cy="48" r="1.5" fill="#FFD34F" />

            <rect x="30" y="40" width="7" height="16" fill="#F07870" stroke="#253D2C" strokeWidth="0.8" />
            <line x1="31" y1="43" x2="36" y2="47" stroke="#FFD34F" strokeWidth="1" />
            <line x1="31" y1="49" x2="36" y2="53" stroke="#FFD34F" strokeWidth="1" />

            {/* Small canting wax burner */}
            <circle cx="51" cy="54" r="3.5" fill="#253D2C" />
            <circle cx="51" cy="54" r="2" fill="#FFD34F" />

            {/* Terracotta / Bamboo roof */}
            <polygon points="10,32 41,44 72,32 41,16" fill="#D96546" stroke="#253D2C" strokeWidth="1" />
            <polygon points="10,32 41,44 41,47 10,35" fill="#B8492C" />
            <polygon points="41,44 72,32 72,35 41,47" fill="#8C3018" />

            {/* Sunflower Yellow Sign: BATIK */}
            <rect x="29" y="18" width="24" height="7" fill="#FFD34F" stroke="#253D2C" strokeWidth="1.2" rx="1" />
            <text x="41" y="23.5" fontSize="4.5" fontWeight="bold" fill="#253D2C" textAnchor="middle" fontFamily="monospace">BATIK</text>
          </svg>
        );

      // 8. Rumah Warga (Traditional Javanese village home with Warm Cream walls & Terracotta roof)
      case 'rumah_warga':
        return (
          <svg width="86" height="78" viewBox="0 0 86 78" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Foundation stone */}
            <polygon points="43,56 76,68 43,78 10,68" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="10,68 43,78 43,81 10,71" fill="#E9E0B4" />
            <polygon points="43,78 76,68 76,71 43,81" fill="#D4C896" />

            {/* Warm cream walls #FFF1C9 */}
            <polygon points="20,57 43,65 43,45 20,38" fill="#FFF1C9" />
            <polygon points="43,65 66,57 66,38 43,45" fill="#E9E0B4" />

            {/* Warm wood door #98613C */}
            <rect x="37" y="49" width="12" height="15" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
            <circle cx="46" cy="56" r="1" fill="#FFD34F" />

            {/* Sunflower yellow lit windows with cross grilles */}
            <rect x="25" y="44" width="7" height="8" fill="#FFD34F" stroke="#253D2C" strokeWidth="1" />
            <line x1="28.5" y1="44" x2="28.5" y2="52" stroke="#253D2C" strokeWidth="0.8" />
            <line x1="25" y1="48" x2="32" y2="48" stroke="#253D2C" strokeWidth="0.8" />

            <rect x="54" y="44" width="7" height="8" fill="#FFD34F" stroke="#253D2C" strokeWidth="1" />
            <line x1="57.5" y1="44" x2="57.5" y2="52" stroke="#253D2C" strokeWidth="0.8" />
            <line x1="54" y1="48" x2="61" y2="48" stroke="#253D2C" strokeWidth="0.8" />

            {/* Tiered Terracotta Roof #D96546 (Inspired by Reference 2) */}
            <polygon points="8,42 43,54 78,42 43,32" fill="#D96546" stroke="#253D2C" strokeWidth="1.2" />
            <polygon points="8,42 43,54 43,57 8,45" fill="#B8492C" />
            <polygon points="43,54 78,42 78,45 43,57" fill="#8C3018" />

            {/* Upper pyramid ridge roof in Warm Terracotta */}
            <polygon points="24,30 43,38 62,30 43,18" fill="#F07870" stroke="#253D2C" strokeWidth="1" />
            <polygon points="24,30 43,38 43,41 24,33" fill="#D96546" />
            <polygon points="43,38 62,30 62,33 43,41" fill="#B8492C" />
            {/* Roof finial */}
            <polygon points="37,20 43,23 49,20 43,11" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />
          </svg>
        );

      // 9. Homestay (Village guesthouse with Sky Blue Roof and Flower Windowboxes)
      case 'homestay':
        return (
          <svg width="80" height="74" viewBox="0 0 80 74" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Warm stone porch */}
            <polygon points="40,54 74,65 40,74 6,65" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="6,65 40,74 40,77 6,68" fill="#E9E0B4" />
            <polygon points="40,74 74,65 74,68 40,77" fill="#D4C896" />

            {/* Warm cream walls #FFF9E6 */}
            <polygon points="18,54 40,62 40,40 18,33" fill="#FFF9E6" />
            <polygon points="40,62 62,54 62,33 40,40" fill="#FFF1C9" />

            {/* Doorway */}
            <rect x="34" y="47" width="12" height="14" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
            <rect x="37" y="50" width="6" height="11" fill="#FFD34F" opacity="0.8" />

            {/* Soft Sky Blue Roof #78D5F0 */}
            <polygon points="10,38 40,50 70,38 40,20" fill="#78D5F0" stroke="#253D2C" strokeWidth="1.2" />
            <polygon points="10,38 40,50 40,53 10,41" fill="#39B9D0" />
            <polygon points="40,50 70,38 70,41 40,53" fill="#0284C7" />
            {/* Chimney */}
            <rect x="37" y="23" width="6" height="5" fill="#D96546" stroke="#253D2C" strokeWidth="0.8" />

            {/* Flower window boxes with Coral & Sunflower blossoms */}
            <rect x="20" y="50" width="10" height="4" fill="#98613C" stroke="#253D2C" strokeWidth="0.5" />
            <circle cx="22" cy="49" r="2.5" fill="#F07870" />
            <circle cx="25" cy="48" r="2.5" fill="#FFD34F" />
            <circle cx="28" cy="49" r="2.5" fill="#FFFFFF" />
          </svg>
        );

      // 10. Sawah Padi (Terraced Rice field with Golden rice ears & fresh green shoots)
      case 'sawah_padi':
        return (
          <svg width="74" height="56" viewBox="0 0 74 56" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Water terrace base */}
            <polygon points="37,22 70,33 37,46 4,33" fill="#39B9D0" stroke="#253D2C" strokeWidth="0.8" />
            <polygon points="37,25 66,34 37,44 8,34" fill="#78D5F0" opacity="0.8" />

            {/* Clusters of ripe golden rice plants standing in fresh green shoots */}
            {[
              { x: 16, y: 34 }, { x: 26, y: 28 }, { x: 37, y: 24 }, { x: 48, y: 28 }, { x: 56, y: 34 },
              { x: 22, y: 38 }, { x: 33, y: 34 }, { x: 44, y: 34 }, { x: 52, y: 39 },
              { x: 29, y: 42 }, { x: 39, y: 40 }, { x: 46, y: 43 }
            ].map((pos, i) => (
              <g key={i}>
                <line x1={pos.x} y1={pos.y} x2={pos.x} y2={pos.y - 11} stroke="#55C83F" strokeWidth="1.8" />
                <circle cx={pos.x - 1} cy={pos.y - 11} r="2.2" fill="#FFD34F" />
                <circle cx={pos.x + 1} cy={pos.y - 13} r="2.2" fill="#FFE07D" />
              </g>
            ))}

            {/* Terraced stone embankment */}
            <line x1="37" y1="38" x2="37" y2="18" stroke="#98613C" strokeWidth="2" />
            <line x1="29" y1="24" x2="45" y2="24" stroke="#98613C" strokeWidth="1.5" />
            {/* Scarecrow with caping hat */}
            <polygon points="27,16 37,8 47,16" fill="#FFD34F" stroke="#98613C" strokeWidth="1" />
          </svg>
        );

      // 11. Balai Warga (Traditional Javanese community hall)
      case 'balai_warga':
        return (
          <svg width="88" height="76" viewBox="0 0 88 76" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            <polygon points="44,54 80,65 44,76 8,65" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="8,65 44,76 44,79 8,68" fill="#E9E0B4" />
            <polygon points="44,76 80,65 80,68 44,79" fill="#D4C896" />

            {/* Pillars */}
            <rect x="18" y="32" width="4" height="32" fill="#D96546" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="33" y="36" width="4" height="32" fill="#D96546" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="54" y="36" width="4" height="32" fill="#B8492C" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="68" y="32" width="4" height="32" fill="#B8492C" stroke="#253D2C" strokeWidth="0.8" />

            {/* Central podium bench */}
            <rect x="39" y="46" width="10" height="6" fill="#98613C" rx="1" stroke="#253D2C" strokeWidth="0.8" />
            <circle cx="44" cy="49" r="1.5" fill="#FFD34F" />

            {/* Roof in Terracotta #D96546 with dark pixel border */}
            <polygon points="6,36 44,49 82,36 44,16" fill="#D96546" stroke="#253D2C" strokeWidth="1.2" />
            <polygon points="6,36 44,49 44,52 6,39" fill="#B8492C" />
            <polygon points="44,49 82,36 82,39 44,52" fill="#8C3018" />
            <polygon points="27,20 44,26 61,20 44,11" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />

            {/* Indonesian Red & White flag on finial */}
            <rect x="39" y="5" width="10" height="3" fill="#EF4444" stroke="#253D2C" strokeWidth="0.5" />
            <rect x="39" y="8" width="10" height="3" fill="#FFFFFF" stroke="#253D2C" strokeWidth="0.5" />
          </svg>
        );

      // 12. Kebun Sayur (Vegetable Garden with Orange Pumpkins, Carrots & Green Cabbages - Reference 1 & 3)
      case 'kebun_sayur':
        return (
          <svg width="74" height="54" viewBox="0 0 74 54" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Split rail wooden fence posts around perimeter */}
            <polygon points="37,24 68,35 37,47 6,35" fill="#5C2438" stroke="#253D2C" strokeWidth="1" />
            <polygon points="6,35 37,47 37,51 6,39" fill="#4A1D2E" />
            <polygon points="37,47 68,35 68,39 37,51" fill="#3A1523" />

            {/* Ripe pumpkins with bright green stems (Reference 1 & 3) */}
            <ellipse cx="20" cy="35" rx="4.5" ry="3.5" fill="#F97316" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="19.5" y="31" width="1.5" height="2" fill="#55C83F" />

            <ellipse cx="29" cy="32" rx="4.5" ry="3.5" fill="#F97316" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="28.5" y="28" width="1.5" height="2" fill="#55C83F" />

            {/* Fresh leafy cabbages in Fresh Green #75D94B */}
            <circle cx="37" cy="29" r="4" fill="#75D94B" stroke="#185B38" strokeWidth="1" />
            <circle cx="37" cy="29" r="2" fill="#9BF075" />

            {/* Sunflower heads (Reference 1) */}
            <circle cx="46" cy="32" r="3.5" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />
            <circle cx="46" cy="32" r="1.5" fill="#78350F" />

            <circle cx="55" cy="36" r="3.5" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />
            <circle cx="55" cy="36" r="1.5" fill="#78350F" />

            {/* Front carrots & radishes sprouting */}
            <circle cx="30" cy="41" r="2.8" fill="#F97316" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="29" y="37" width="2" height="2.5" fill="#75D94B" />

            <circle cx="38" cy="39" r="2.8" fill="#F07870" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="37" y="35" width="2" height="2.5" fill="#75D94B" />

            <circle cx="46" cy="41" r="2.8" fill="#F97316" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="45" y="37" width="2" height="2.5" fill="#75D94B" />
          </svg>
        );

      // 13. Kebun Bunga (Flower Garden Hedges with Coral, White & Sunflower Blossoms - Reference 2)
      case 'kebun_bunga':
        return (
          <svg width="74" height="54" viewBox="0 0 74 54" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            <polygon points="37,24 68,35 37,47 6,35" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="6,35 37,47 37,51 6,39" fill="#E9E0B4" />
            <polygon points="37,47 68,35 68,39 37,51" fill="#D4C896" />

            {/* Rich garden hedge bush in Fresh Green #55C83F */}
            <polygon points="37,27 64,36 37,45 10,36" fill="#319447" />

            {/* Colorful flower blossoms (Roses, Chamomiles & Sunflowers) */}
            {[
              { x: 20, y: 34, c: '#F07870' },
              { x: 28, y: 31, c: '#FFD34F' },
              { x: 37, y: 29, c: '#FFFFFF' },
              { x: 46, y: 31, c: '#F07870' },
              { x: 54, y: 35, c: '#FFD34F' },
              { x: 27, y: 39, c: '#FFFFFF' },
              { x: 36, y: 37, c: '#F07870' },
              { x: 45, y: 39, c: '#FFD34F' },
            ].map((f, i) => (
              <g key={i}>
                <line x1={f.x} y1={f.y} x2={f.x} y2={f.y - 7} stroke="#55C83F" strokeWidth="1.5" />
                <circle cx={f.x} cy={f.y - 7} r="3.2" fill={f.c} stroke="#253D2C" strokeWidth="0.8" />
                <circle cx={f.x} cy={f.y - 7} r="1.2" fill="#FFD34F" />
              </g>
            ))}
          </svg>
        );

      // 14. Pohon (Layered round lush green tree - Reference 1 & 3)
      case 'pohon':
        return (
          <svg width="90" height="98" viewBox="0 0 90 98" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            {/* Soft ground shadow */}
            <ellipse cx="45" cy="90" rx="30" ry="8" fill="#185B38" opacity="0.35" />

            {/* Warm wood trunk #98613C with dark outline */}
            <polygon points="39,90 51,90 48,58 42,58" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
            <polygon points="42,58 48,58 51,90 45,90" fill="#7A4C2E" />

            {/* Layered round foliage in Vibrant Spring Greens (Reference 1 round fluffy trees) */}
            {/* Deep shadow layer */}
            <circle cx="31" cy="52" r="16" fill="#185B38" stroke="#253D2C" strokeWidth="1" />
            <circle cx="59" cy="52" r="16" fill="#185B38" stroke="#253D2C" strokeWidth="1" />
            <circle cx="45" cy="48" r="18" fill="#319447" stroke="#253D2C" strokeWidth="1" />

            {/* Mid green layer */}
            <circle cx="29" cy="36" r="18" fill="#55C83F" stroke="#253D2C" strokeWidth="1" />
            <circle cx="61" cy="36" r="18" fill="#319447" stroke="#253D2C" strokeWidth="1" />
            <circle cx="45" cy="30" r="20" fill="#55C83F" stroke="#253D2C" strokeWidth="1" />

            {/* Top highlight canopy in Fresh Green #75D94B & #9BF075 */}
            <circle cx="41" cy="20" r="15" fill="#75D94B" stroke="#253D2C" strokeWidth="1" />
            <circle cx="48" cy="24" r="10" fill="#9BF075" />
          </svg>
        );

      // 15. Jembatan Kayu (Warm timber bridge over clear cyan water)
      case 'jembatan_kayu':
        return (
          <svg width="76" height="50" viewBox="0 0 76 50" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            <polygon points="38,13 70,27 38,43 6,27" fill="#98613C" stroke="#253D2C" strokeWidth="1.2" />
            <polygon points="6,27 38,43 38,47 6,31" fill="#7A4C2E" />
            <polygon points="38,43 70,27 70,31 38,47" fill="#582F0E" />

            {/* Wooden plank slats */}
            {[16, 22, 28, 34, 40, 46, 52, 58].map((x, i) => (
              <line key={i} x1={x - 4} y1={25 + (i < 4 ? i * 2 : (8 - i) * 2)} x2={x + 4} y2={29 + (i < 4 ? i * 2 : (8 - i) * 2)} stroke="#253D2C" strokeWidth="1.5" />
            ))}

            {/* Handrail posts */}
            <rect x="10" y="17" width="3" height="13" fill="#253D2C" />
            <rect x="37" y="25" width="3" height="15" fill="#253D2C" />
            <rect x="64" y="17" width="3" height="13" fill="#253D2C" />
            <line x1="11" y1="19" x2="65" y2="19" stroke="#FFD34F" strokeWidth="2.2" />
          </svg>
        );

      // 16. Dermaga Kano (Warm wood pier with cyan canoe)
      case 'dermaga_kano':
        return (
          <svg width="78" height="56" viewBox="0 0 78 56" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            <polygon points="39,21 68,33 39,45 10,33" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="10,33 39,45 39,49 10,37" fill="#E9E0B4" />
            <polygon points="39,45 68,33 68,37 39,49" fill="#D4C896" />
            <rect x="14" y="25" width="3" height="10" fill="#253D2C" />
            <rect x="62" y="25" width="3" height="10" fill="#253D2C" />

            {/* Canoe in Soft Sky Blue #78D5F0 & Coral #F07870 */}
            <g transform="translate(19, 31)">
              <ellipse cx="22" cy="12" rx="17" ry="5.5" fill="#78D5F0" stroke="#253D2C" strokeWidth="1" />
              <ellipse cx="22" cy="11" rx="15" ry="4" fill="#F07870" />
              <line x1="12" y1="6" x2="32" y2="16" stroke="#FFD34F" strokeWidth="2.5" />
            </g>
          </svg>
        );

      // 17. Gazebo (Garden gazebo with Terracotta Roof)
      case 'gazebo':
        return (
          <svg width="70" height="66" viewBox="0 0 70 66" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            <polygon points="35,43 62,53 35,61 8,53" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="8,53 35,61 35,64 8,56" fill="#E9E0B4" />
            <polygon points="35,61 62,53 62,56 35,64" fill="#D4C896" />

            <rect x="14" y="29" width="3" height="26" fill="#98613C" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="53" y="29" width="3" height="26" fill="#7A4C2E" stroke="#253D2C" strokeWidth="0.8" />

            <polygon points="6,29 35,39 64,29 35,11" fill="#D96546" stroke="#253D2C" strokeWidth="1.2" />
            <polygon points="6,29 35,39 35,43 6,33" fill="#B8492C" />
            <polygon points="35,39 64,29 64,33 35,43" fill="#8C3018" />
            <polygon points="27,17 35,20 43,17 35,9" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />
          </svg>
        );

      // 18. Bangku (Warm wood garden bench with pale stone supports - Reference 3)
      case 'bangku':
        return (
          <svg width="50" height="44" viewBox="0 0 50 44" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            <polygon points="25,19 44,27 25,35 6,27" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
            <polygon points="6,27 25,35 25,38 6,30" fill="#7A4C2E" />
            <polygon points="25,35 44,27 44,30 25,38" fill="#582F0E" />

            {/* Backrest slats */}
            <polygon points="12,15 31,23 31,27 12,19" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />
            <rect x="10" y="28" width="3" height="9" fill="#253D2C" />
            <rect x="24" y="35" width="3" height="6" fill="#253D2C" />
            <rect x="38" y="28" width="3" height="9" fill="#253D2C" />
          </svg>
        );

      // 19. Dekorasi Jalan (Warm village signpost with lantern)
      case 'dekorasi_jalan':
        return (
          <svg width="44" height="54" viewBox="0 0 44 54" className="pixel-art pointer-events-none select-none overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
            <rect x="21" y="17" width="3.5" height="32" fill="#98613C" stroke="#253D2C" strokeWidth="0.8" />
            {/* Wooden directional sign */}
            <polygon points="15,17 29,17 35,20 29,23 15,23" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <text x="23" y="21" fontSize="3.5" fontWeight="bold" fill="#253D2C" textAnchor="middle" fontFamily="monospace">DESA ▶</text>

            {/* Glowing lantern */}
            <polygon points="20,15 23,6 25,15" fill="#FFD34F" stroke="#253D2C" strokeWidth="0.8" />
            <circle cx="23" cy="11" r="5" fill="#FFD34F" opacity="0.4" />
          </svg>
        );

      // 20. Maskot Kucing (Si Manis mascot)
      case 'maskot_kucing':
        return (
          <svg width="50" height="54" viewBox="0 0 50 54" className="pixel-art pointer-events-none select-none overflow-visible animate-mascot-bob" style={{ shapeRendering: 'crispEdges' }}>
            <ellipse cx="25" cy="48" rx="10" ry="3" fill="#185B38" opacity="0.35" />
            <rect x="19" y="27" width="12" height="14" fill="#FFF1C9" rx="3" stroke="#253D2C" strokeWidth="1" />
            <rect x="25" y="27" width="6" height="8" fill="#F97316" rx="2" />
            <rect x="20" y="41" width="3" height="6" fill="#FFF1C9" />
            <rect x="27" y="41" width="3" height="6" fill="#FFF1C9" />
            <path d="M 19 37 Q 11 33 13 25" stroke="#F97316" strokeWidth="3" fill="none" strokeLinecap="round" />
            <rect x="16" y="15" width="18" height="14" fill="#FFF1C9" rx="4" stroke="#253D2C" strokeWidth="1" />
            <polygon points="27,15 34,15 34,23" fill="#F97316" />
            {/* Ears */}
            <polygon points="17,15 19,8 24,15" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1" />
            <polygon points="26,15 31,8 33,15" fill="#F97316" stroke="#253D2C" strokeWidth="1" />
            {/* Eyes */}
            <circle cx="21" cy="22" r="1.5" fill="#253D2C" />
            <circle cx="29" cy="22" r="1.5" fill="#253D2C" />
            <polygon points="24,24 26,24 25,25.5" fill="#F07870" />
            {/* Emerald bandana */}
            <rect x="30" y="29" width="6" height="8" fill="#55C83F" rx="2" stroke="#253D2C" strokeWidth="0.5" />
            {/* Speech bubble */}
            <rect x="21" y="3" width="10" height="6" fill="#FFFFFF" stroke="#253D2C" strokeWidth="1" rx="2" />
            <text x="26" y="7.5" fontSize="4.5" fontWeight="bold" fill="#F07870" textAnchor="middle">♥</text>
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div style={isFlipped ? { transform: 'scaleX(-1)' } : undefined}>
      {renderContent()}
    </div>
  );
};
