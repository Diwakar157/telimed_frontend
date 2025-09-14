import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { mockApi, type Lab } from "../mockApi";

export default function Labs() {
  const [labs, setLabs] = useState<Lab[]>([]);

  useEffect(() => {
    mockApi.getLabs().then(setLabs).catch(console.error);
  }, []);

  return (
    <div>
      <h2>Available Labs</h2>
      <div className="grid">
        {labs.map((l) => (
          <div className="card" key={l.id}>
            <h3>{l.name}</h3>
            <div>{l.address}</div>
            <div>Location: {l.location}</div>
            <div>Rating: {l.rating ?? "-"}</div>
            <div style={{ marginTop: 8 }}>
              <Link to={`/labs/${l.id}`} className="button">View</Link>
              <Link to={`/book/${l.id}`} style={{ marginLeft: 8 }} className="button">Book</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
