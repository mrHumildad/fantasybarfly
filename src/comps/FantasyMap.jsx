import React, { useMemo, useState } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

const FantasyMap = ({ data }) => {
  const [selected, setSelected] = useState(null);

  if (!data || !data.features) {
    return <div className="text-white">Loading map data...</div>;
  }

  // Compute safe bounding box
  const bounds = useMemo(() => {
    const all = [];

    const collectCoords = (coords) => {
      if (Array.isArray(coords[0])) coords.forEach(collectCoords);
      else if (typeof coords[0] === "number") all.push(coords);
    };

    data.features.forEach((f) => {
      if (f.coordinates) collectCoords(f.coordinates);
      if (f.geometry?.coordinates) collectCoords(f.geometry.coordinates);
      if (f.geometries)
        f.geometries.forEach((g) => collectCoords(g.coordinates));
    });

    if (all.length === 0) return [-500, -500, 1000, 1000];
    const xs = all.map(([x]) => x);
    const ys = all.map(([, y]) => y);
    const minX = Math.min(...xs),
      maxX = Math.max(...xs),
      minY = Math.min(...ys),
      maxY = Math.max(...ys);
    const width = maxX - minX;
    const height = maxY - minY;
    return [minX - 50, -maxY - 50, width + 100, height + 100];
  }, [data]);

  const renderPolygon = (coords, color, key, props = {}) => (
    <polygon
      key={key}
      points={coords.map(([x, y]) => `${x},${-y}`).join(" ")}
      fill={color}
      stroke="black"
      strokeWidth="1"
      opacity="0.9"
      {...props}
    />
  );

  const renderLine = (coords, color, width, key) => (
    <polyline
      key={key}
      points={coords.map(([x, y]) => `${x},${-y}`).join(" ")}
      fill="none"
      stroke={color}
      strokeWidth={width || 2}
      strokeLinecap="round"
    />
  );

  const renderFeature = (f, i) => {
    const id = f.id || i;
    const geom = f.geometry || f;
    const { coordinates, geometries } = geom;

    if (id === "values") return null;

    // 🌍 EARTH polygon
    if (id === "earth" && coordinates) {
      return renderPolygon(coordinates[0], "#5a8854", id);
    }

    // 🌊 SEA polygon
    if (id === "sea" && coordinates) {
      return renderPolygon(coordinates[0], "#1e3a8a", id);
    }

    // 🧱 BUILDINGS (MultiPolygon)
    if (id === "buildings" && coordinates) {
      return coordinates.map((poly, j) =>
        renderPolygon(poly[0], "#b58c5a", `${id}-${j}`)
      );
    }

    // 🍺 TAVERNS (MultiPolygon)
    if (id === "taverns" && coordinates) {
      return coordinates.map((poly, j) =>
        renderPolygon(poly[0], selected === `${id}-${j}` ? "#ff0000" : "#b91c1c", `${id}-${j}`, {
          onClick: () => {
            console.log("Clicked tavern:", `${id}-${j}`);
            setSelected(`${id}-${j}`);
          },
          onMouseEnter: (e) => (e.target.style.opacity = 1),
          onMouseLeave: (e) => (e.target.style.opacity = 0.9),
          cursor: "pointer",
        })
      );
    }

    // 🌊 RIVERS
    if (id === "rivers" && geometries) {
      return geometries.map((g, j) =>
        renderLine(g.coordinates, "#4cc9f0", g.width || 8, `${id}-${j}`)
      );
    }

    // 🛣️ ROADS
    if (id === "roads" && geometries) {
      return geometries.map((g, j) =>
        renderLine(g.coordinates, "#888", g.width || 6, `${id}-${j}`)
      );
    }

    // 🧱 WALLS
    if (id === "walls" && geometries) {
      return geometries.map((g, j) =>
        renderPolygon(g.coordinates[0], "#555", `${id}-${j}`)
      );
    }

    // 🌉 PLANKS
    if (id === "planks" && geometries) {
      return geometries.map((g, j) =>
        renderLine(g.coordinates, "#c084fc", g.width || 3, `${id}-${j}`)
      );
    }

    return null;
  };

  return (
    <div className="w-full h-screen bg-slate-900 flex items-center justify-center">
      <TransformWrapper minScale={0.3} maxScale={5}>
        <TransformComponent>
          <svg
            width="2000"
            height="2000"
            viewBox={bounds.join(" ")}
            style={{
              background: "#2c2f36",
              border: "2px solid #444",
              borderRadius: "10px",
            }}
          >
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path
                  d="M 50 0 L 0 0 0 50"
                  fill="none"
                  stroke="#555"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>

            <rect
              x={bounds[0]}
              y={bounds[1]}
              width={bounds[2]}
              height={bounds[3]}
              fill="url(#grid)"
            />

            {data.features.map(renderFeature)}
          </svg>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
};

export default FantasyMap;
