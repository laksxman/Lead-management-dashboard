import { Link } from "react-router-dom";

const LeadCard = ({ lead }) => {
  return (
    <div style={styles.card}>
      <div>
        <h4 style={styles.name}>{lead.name}</h4>
        <p style={styles.text}>Email: {lead.email}</p>
        <p style={styles.text}>Status: <b>{lead.status}</b></p>
        <p style={styles.text}>Source: {lead.source}</p>
      </div>

      <Link to={`/leads/${lead._id}`} style={styles.button}>
        View Details
      </Link>
    </div>
  );
};

const styles = {
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #ddd",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "5px",
    backgroundColor: "#fafafa",
  },
  name: {
    margin: "0 0 5px 0",
  },
  text: {
    margin: "2px 0",
    fontSize: "14px",
  },
  button: {
    textDecoration: "none",
    padding: "8px 12px",
    backgroundColor: "#333",
    color: "#fff",
    borderRadius: "4px",
    fontSize: "13px",
  },
};

export default LeadCard;
