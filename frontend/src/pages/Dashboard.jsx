import Navbar from "../components/Navbar";
import api from "../api/axios";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/api/leads/stats").then(res => setStats(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Analytics</h2>
        <p>Total Leads: {stats.totalLeads}</p>
        <p>Converted Leads: {stats.converted}</p>
        <p>New Leads: {stats.new}</p>
      </div>
    </>
  );
};

export default Dashboard;
