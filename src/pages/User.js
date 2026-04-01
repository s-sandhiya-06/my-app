import { useParams } from "react-router-dom";

export default function User() {
  const { id } = useParams();

  return (
    <div className="container">
      <div className="card">
        <h1>User Profile</h1>
        <p>User ID: <b>{id}</b></p>
        <p>This is a dynamic route example.</p>
      </div>
    </div>
  );
}