import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import { Link } from "react-router-dom";
import { LEAD_STATUS, LEAD_SOURCES } from "../utils/constants";

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get(`/api/leads?page=${page}&limit=10`)
      .then(res => setLeads(res.data.leads));
  }, [page]);

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Leads</h2>
        {leads.map(lead => (
          <div key={lead._id} style={styles.card}>
            <p>{lead.name} - {lead.status}</p>
            <Link to={`/leads/${lead._id}`}>View</Link>
          </div>
        ))}
        <Pagination page={page} setPage={setPage} />
      </div>
    </>
  );
};

const styles = {
  card: { border: "1px solid #ccc", padding: "10px", marginBottom: "10px" },
};

export default Leads;
