import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div style={styles.nav}>
      <h3>Lead Dashboard</h3>
      <div>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/leads" style={styles.link}>Leads</Link>
      </div>
    </div>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#333",
    color: "#fff",
  },
  link: {
    color: "#fff",
    marginLeft: "15px",
    textDecoration: "none",
  },
};

export default Navbar;
