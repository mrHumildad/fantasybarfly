import React, { useState } from "react";
import geoData from "./duskcliffs.json";
import FantasyMap from "./comps/FantasyMap.jsx";

function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <FantasyMap data={geoData} onSelect={setSelected} />

      {selected && (
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            background: "rgba(0,0,0,0.7)",
            color: "white",
            padding: "10px 15px",
            borderRadius: "8px",
          }}
        >
          <strong>{selected.name}</strong>
          <br />
          Type: {selected.buildingType}
          <br />
          Material: {selected.material}
        </div>
      )}
    </div>
  );
}

export default App;
