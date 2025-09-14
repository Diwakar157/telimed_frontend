import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { mockApi, type Lab, type Test } from "../mockApi";

export default function LabDetails() {
  const { id } = useParams();
  const [lab, setLab] = useState<Lab | null>(null);
  const [tests, setTests] = useState<Test[]>([]);

  useEffect(() => {
    if (id) {
      mockApi.getLab(Number(id)).then(setLab).catch(console.error);
      mockApi.getTests().then(setTests).catch(console.error);
    }
  }, [id]);

  if (!lab) return <p>Loading...</p>;

  return (
    <div>
      <h2>{lab.name}</h2>
      <p>{lab.address}</p>
      <p>Location: {lab.location}</p>
      <p>Rating: {lab.rating ?? "-"}</p>

      <h3>Available Tests</h3>
      <ul>
        {tests.map((t) => (
          <li key={t.id}>
            {t.name} - ₹{t.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
