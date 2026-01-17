import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

const LeadDetails = () => {
  const { id } = useParams();
  const [lead, setLead] = useState(null);

  useEffect(() => {
    api.get(`/api/leads/${id}`).then(res => setLead(res.data));
  }, [id]);

  if (!lead) return <p>Loading...</p>;

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>{lead.name}</h2>
        <p>Email: {lead.email}</p>
        <p>Status: {lead.status}</p>
        <p>Source: {lead.source}</p>
      </div>
    </>
  );
};

export default LeadDetails;
