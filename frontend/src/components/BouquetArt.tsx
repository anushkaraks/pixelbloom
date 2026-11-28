import React from "react";
import { CATALOG_BY_ID, RIBBON_BY_ID, WRAPPING_BY_ID } from "../data/catalog";
import {
  BouquetItem,
  BowStyleId,
  DecorationsState,
  RibbonColorId,
  WrappingStyleId,
} from "../types/bouquet";

interface BouquetArtProps {
  items: BouquetItem[];
  wrapping: WrappingStyleId;
  ribbonColor: RibbonColorId;
  bowStyle: BowStyleId;
  decorations: DecorationsState;
  selectedUid?: string | null;
  interactive?: boolean;
  onSelectItem?: (uid: string | null) => void;
  onStartDragItem?: (uid: string, e: React.PointerEvent) => void;
}

const BASE_SPRITE_SIZE = 74;

export const BouquetArt: React.FC<BouquetArtProps> = ({
  items,
  wrapping,
  ribbonColor,
  bowStyle,
  decorations,
  selectedUid = null,
  interactive = false,
  onSelectItem,
  onStartDragItem,
}) => {
  const wrap = WRAPPING_BY_ID[wrapping] ?? WRAPPING_BY_ID.blush;
  const ribbon = RIBBON_BY_ID[ribbonColor] ?? RIBBON_BY_ID.rose;

  const sortedItems = [...items].sort((a, b) => a.zIndex - b.zIndex);
  const patternPrefix = interactive ? "main" : "preview";

  return (
    <svg
      viewBox="-210 -255 420 430"
      className="w-full h-full select-none overflow-visible"
      onPointerDown={(e) => {
        if (interactive && e.target === e.currentTarget && onSelectItem) {
          onSelectItem(null);
        }
      }}
    >
      <defs>
        {/* Gingham pattern for ribbon */}
        <pattern
          id={`${patternPrefix}-gingham`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="10" fill={ribbon.light} />
          <rect width="5" height="10" fill={ribbon.main} fillOpacity="0.65" />
          <rect width="10" height="5" fill={ribbon.main} fillOpacity="0.65" />
          <rect width="5" height="5" fill={ribbon.dark} fillOpacity="0.35" />
        </pattern>

        {/* Striped pattern for ribbon */}
        <pattern
          id={`${patternPrefix}-striped`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect width="8" height="8" fill={ribbon.main} />
          <rect width="3" height="8" fill={ribbon.light} fillOpacity="0.75" />
        </pattern>

        <filter
          id={`${patternPrefix}-soft-shadow`}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="6"
            floodColor="#5C473B"
            floodOpacity="0.09"
          />
        </filter>
      </defs>

      {/* Subtle warm ground shadow */}
      <ellipse cx="0" cy="146" rx="84" ry="14" fill="#E8DCCB" opacity="0.75" />

      {/* Extra foliage behind the bouquet */}
      {decorations.extraFoliage && (
        <g opacity="0.92">
          <path
            d="M -68 -64 Q -112 -96 -116 -128 Q -84 -112 -58 -76 Z"
            fill="#88A98B"
            stroke="#597A5C"
            strokeWidth="1.4"
          />
          <path
            d="M 68 -64 Q 112 -96 116 -128 Q 84 -112 58 -76 Z"
            fill="#88A98B"
            stroke="#597A5C"
            strokeWidth="1.4"
          />
          <path
            d="M -42 -118 Q -70 -164 -60 -192 Q -36 -166 -26 -122 Z"
            fill="#A1BEA2"
            stroke="#597A5C"
            strokeWidth="1.4"
          />
          <path
            d="M 42 -118 Q 70 -164 60 -192 Q 36 -166 26 -122 Z"
            fill="#A1BEA2"
            stroke="#597A5C"
            strokeWidth="1.4"
          />
        </g>
      )}

      {/* WRAPPING PAPER: Back inner cuff */}
      <g filter={`url(#${patternPrefix}-soft-shadow)`}>
        {/* Back outer collar */}
        <path
          d="M -92 -42 Q -96 -62 -76 -68 L 0 -58 L 76 -68 Q 96 -62 92 -42 L 56 128 Q 0 136 -56 128 Z"
          fill={wrap.paperInner}
          stroke={wrap.stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Subtle inner fold lines */}
        <path
          d="M -64 -62 L -28 24 M 64 -62 L 28 24"
          stroke={wrap.paperFold}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      {/* Optional Baby's breath clouds tucked into the bouquet */}
      {decorations.babysBreath && (
        <g opacity="0.95">
          {[
            [-68, -96],
            [-76, -74],
            [68, -94],
            [76, -72],
            [-26, -142],
            [28, -140],
            [0, -68],
          ].map(([bx, by], i) => (
            <g key={i} transform={`translate(${bx}, ${by})`}>
              <circle
                cx="0"
                cy="0"
                r="4.2"
                fill="#FFFDF8"
                stroke="#D5C8B8"
                strokeWidth="1"
              />
              <circle
                cx="-5"
                cy="3"
                r="3.2"
                fill="#FFFDF8"
                stroke="#D5C8B8"
                strokeWidth="0.9"
              />
              <circle
                cx="5"
                cy="2"
                r="3"
                fill="#FFFDF8"
                stroke="#D5C8B8"
                strokeWidth="0.9"
              />
              <circle cx="0" cy="0" r="1.2" fill="#E8CA7A" />
            </g>
          ))}
        </g>
      )}

      {/* PIXEL-ART FLOWERS (nearest-neighbour crisp rendering) */}
      <g>
        {sortedItems.map((item) => {
          const spec = CATALOG_BY_ID[item.catalogId];
          if (!spec) return null;
          const variant = spec.variants[item.variantIndex] ?? spec.variants[0];
          const size = BASE_SPRITE_SIZE * item.scale;
          const isSelected = interactive && item.uid === selectedUid;

          return (
            <g
              key={item.uid}
              transform={`translate(${item.x}, ${item.y}) rotate(${item.rotation})`}
              style={{
                cursor: interactive ? "grab" : "default",
                touchAction: "none",
              }}
              onPointerDown={(e) => {
                if (!interactive) return;

                e.preventDefault();
                e.stopPropagation();

                onSelectItem?.(item.uid);
                onStartDragItem?.(item.uid, e);
              }}
            >
              <rect
                x={-size / 2 - 8}
                y={-size / 2 - 8}
                width={size + 16}
                height={size + 16}
                fill="transparent"
                pointerEvents="all"
              />
              <image
                href={variant.spritePath}
                x={-size / 2}
                y={-size / 2}
                width={size}
                height={size}
                style={{ imageRendering: "pixelated" }}
                pointerEvents="none"
              />
              {isSelected && (
                <g>
                  <rect
                    x={-size / 2 - 4}
                    y={-size / 2 - 4}
                    width={size + 8}
                    height={size + 8}
                    rx="6"
                    fill="none"
                    stroke="#B94E67"
                    strokeWidth="1.8"
                    strokeDasharray="5 4"
                  />
                  {/* Corner dots */}
                  {[
                    [-size / 2 - 4, -size / 2 - 4],
                    [size / 2 + 4, -size / 2 - 4],
                    [-size / 2 - 4, size / 2 + 4],
                    [size / 2 + 4, size / 2 + 4],
                  ].map(([cx, cy], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="3.2"
                      fill="#FFFDF9"
                      stroke="#B94E67"
                      strokeWidth="1.6"
                    />
                  ))}
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* WRAPPING PAPER: Front overlapping layered cone */}
      <g style={{ pointerEvents: "none" }}>
        {/* Left overlapping fold */}
        <path
          d="M -88 -26 Q -44 -8 12 36 L 44 128 Q 0 135 -48 128 Z"
          fill={wrap.paperMain}
          stroke={wrap.stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Soft shading under right fold */}
        <path
          d="M -18 14 L 46 128 L 28 129 L -26 22 Z"
          fill={wrap.paperShadow}
          opacity="0.35"
        />
        {/* Right overlapping fold */}
        <path
          d="M 88 -26 Q 42 -6 -10 40 L -46 128 Q 0 136 48 128 Z"
          fill={wrap.paperFold}
          stroke={wrap.stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Front center highlight crease */}
        <path
          d="M 0 46 Q 4 86 2 128"
          stroke={wrap.paperInner}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Bottom cuff trim */}
        <path
          d="M -46 128 Q 0 135 48 128"
          fill="none"
          stroke={wrap.stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* RIBBON & BOW at the bouquet neck */}
      <g transform="translate(0, 56)" style={{ pointerEvents: "none" }}>
        {(() => {
          const bowFill =
            bowStyle === "gingham"
              ? `url(#${patternPrefix}-gingham)`
              : bowStyle === "striped"
                ? `url(#${patternPrefix}-striped)`
                : ribbon.main;

          return (
            <>
              {/* Neck wrap band */}
              <path
                d="M -52 -6 Q 0 4 52 -6 L 49 9 Q 0 18 -49 9 Z"
                fill={bowFill}
                stroke={ribbon.dark}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {/* Flowing ribbon tails */}
              <path
                d="M -6 8 Q -24 34 -34 62 L -20 56 L -12 66 Q -6 36 -2 10 Z"
                fill={bowFill}
                stroke={ribbon.dark}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M 6 8 Q 24 34 34 62 L 20 56 L 12 66 Q 6 36 2 10 Z"
                fill={bowFill}
                stroke={ribbon.dark}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {bowStyle !== "simple" && (
                <>
                  {/* Left bow loop */}
                  <path
                    d="M -4 -1 C -26 -24 -52 -16 -48 4 C -45 20 -20 18 -4 6 Z"
                    fill={bowFill}
                    stroke={ribbon.dark}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  {/* Right bow loop */}
                  <path
                    d="M 4 -1 C 26 -24 52 -16 48 4 C 45 20 20 18 4 6 Z"
                    fill={bowFill}
                    stroke={ribbon.dark}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  {/* Inner loop crease */}
                  <path
                    d="M -10 2 Q -26 -4 -34 2 M 10 2 Q 26 -4 34 2"
                    fill="none"
                    stroke={ribbon.dark}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  {bowStyle === "satin" && (
                    <>
                      <path
                        d="M -16 -9 Q -28 -11 -36 -4"
                        fill="none"
                        stroke={ribbon.light}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                      <path
                        d="M 16 -9 Q 28 -11 36 -4"
                        fill="none"
                        stroke={ribbon.light}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                    </>
                  )}
                </>
              )}

              {/* Center knot */}
              <rect
                x="-9"
                y="-6"
                width="18"
                height="16"
                rx="6"
                fill={ribbon.main}
                stroke={ribbon.dark}
                strokeWidth="1.9"
              />
              {bowStyle === "satin" && (
                <ellipse
                  cx="-2"
                  cy="-1"
                  rx="3"
                  ry="2"
                  fill={ribbon.light}
                  opacity="0.65"
                />
              )}
            </>
          );
        })()}
      </g>

      {/* DECORATIONS OVERLAY */}
      <g style={{ pointerEvents: "none" }}>
        {decorations.sparkles && (
          <g>
            {[
              [-118, -148, 1],
              [122, -138, 0.9],
              [-134, -46, 0.75],
              [132, -32, 0.85],
              [8, -206, 0.85],
            ].map(([sx, sy, sc], i) => (
              <g key={i} transform={`translate(${sx}, ${sy}) scale(${sc})`}>
                <path
                  d="M 0 -9 L 2.2 -2.2 L 9 0 L 2.2 2.2 L 0 9 L -2.2 2.2 L -9 0 L -2.2 -2.2 Z"
                  fill="#F3CE68"
                  stroke="#C99C3B"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>
        )}

        {decorations.butterflies && (
          <g>
            {[
              [-104, -172, -18, "#C8B4E3", "#7E68A6"],
              [110, -104, 16, "#F2B5C6", "#A86278"],
            ].map(([bx, by, rot, fill, stroke], i) => (
              <g
                key={i}
                transform={`translate(${bx}, ${by}) rotate(${rot}) scale(0.95)`}
              >
                <path
                  d="M -1 -2 C -10 -12 -18 -6 -13 3 C -10 8 -3 5 -1 2 Z"
                  fill={fill as string}
                  stroke={stroke as string}
                  strokeWidth="1.2"
                />
                <path
                  d="M 1 -2 C 10 -12 18 -6 13 3 C 10 8 3 5 1 2 Z"
                  fill={fill as string}
                  stroke={stroke as string}
                  strokeWidth="1.2"
                />
                <line
                  x1="0"
                  y1="-6"
                  x2="0"
                  y2="7"
                  stroke={stroke as string}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </g>
        )}

        {decorations.hearts && (
          <g>
            {[
              [-92, -192, -12, 0.85],
              [96, -178, 14, 0.75],
              [-126, 12, -8, 0.7],
            ].map(([hx, hy, rot, sc], i) => (
              <g
                key={i}
                transform={`translate(${hx}, ${hy}) rotate(${rot}) scale(${sc})`}
              >
                <path
                  d="M 0 6 C -10 -2 -10 -10 -4 -10 C -1 -10 0 -7 0 -6 C 0 -7 1 -10 4 -10 C 10 -10 10 -2 0 6 Z"
                  fill="#E899AB"
                  stroke="#B45E73"
                  strokeWidth="1.3"
                />
              </g>
            ))}
          </g>
        )}

        {decorations.stars && (
          <g>
            {[
              [-142, -108, 0.8],
              [142, -158, 0.9],
              [114, 24, 0.75],
            ].map(([sx, sy, sc], i) => (
              <g key={i} transform={`translate(${sx}, ${sy}) scale(${sc})`}>
                <polygon
                  points="0,-8 2.4,-2.6 8,-2.6 3.5,1.2 5.2,7 0,3.6 -5.2,7 -3.5,1.2 -8,-2.6 -2.4,-2.6"
                  fill="#F7DF8D"
                  stroke="#C4A046"
                  strokeWidth="1.1"
                />
              </g>
            ))}
          </g>
        )}
      </g>
    </svg>
  );
};
