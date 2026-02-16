import { Map, Marker } from "pigeon-maps";

interface Center {
  name: string;
  coords: [number, number];  // ← tuple mutable explícito
}

export default function MapPage() {
  const centers: Center[] = [
    { name: 'Hospital Clínic', coords: [41.3894, 2.1523] },
    { name: 'Hospital Sant Pau', coords: [41.4110, 2.1746] },
    { name: 'Hospital Vall d\'Hebron', coords: [41.4257, 2.1414] },
    { name: 'Centre Mèdic Teknon', coords: [41.4060, 2.1280] },
  ];

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Mapa de Centres Mèdics</h1>
      <Map height={500} defaultCenter={[41.3851, 2.1734]} defaultZoom={12}>
        {centers.map((center) => (
          <Marker key={center.name} width={50} anchor={center.coords}>
            <div className="bg-white p-1 rounded">{center.name}</div>
          </Marker>
        ))}
      </Map>
    </div>
  );
}