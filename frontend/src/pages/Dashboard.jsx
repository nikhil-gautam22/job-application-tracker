import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [counts, setCounts] = useState({
    total: 0,
    saved: 0,
    applied: 0,
    screening: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
    withdrawn: 0,
  });

  useEffect(() => {
    const getApplicationCount = async () => {
      try {
        const res = await API.get("/count");

        setCounts(res.data);
      } catch (error) {
        console.error(
          "Failed to get application counts:",
          error.response?.data || error.message
        );
      }
    };

    getApplicationCount();
  }, []);

  return (
    <div className="dashboard">

      <h1>Dashboard</h1>

      <p>Track Your Job Applications</p>

      <div className="stats-grid">

        <div className="stat-card">
          <h3>Total</h3>
          <h2>{counts.total}</h2>
        </div>

        <div className="stat-card">
          <h3>Saved</h3>
          <h2>{counts.saved}</h2>
        </div>

        <div className="stat-card">
          <h3>Applied</h3>
          <h2>{counts.applied}</h2>
        </div>

        <div className="stat-card">
          <h3>Screening</h3>
          <h2>{counts.screening}</h2>
        </div>

        <div className="stat-card">
          <h3>Interview</h3>
          <h2>{counts.interview}</h2>
        </div>

        <div className="stat-card">
          <h3>Offer</h3>
          <h2>{counts.offer}</h2>
        </div>

        <div className="stat-card">
          <h3>Rejected</h3>
          <h2>{counts.rejected}</h2>
        </div>

        <div className="stat-card">
          <h3>Withdrawn</h3>
          <h2>{counts.withdrawn}</h2>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

