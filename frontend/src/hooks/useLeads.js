import { useEffect, useState } from "react";
import api from "../api/axios";

const useLeads = ({
  page = 1,
  limit = 10,
  search = "",
  status = "",
  source = "",
  sort = "createdAt",
} = {}) => {
  const [leads, setLeads] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = {
          page,
          limit,
          search,
          status,
          source,
          sort,
        };

        const res = await api.get("/api/leads", { params });

        setLeads(res.data.leads);
        setTotalPages(res.data.totalPages);
      } catch (err) {
        setError("Failed to load leads");
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, [page, limit, search, status, source, sort]);

  return {
    leads,
    totalPages,
    loading,
    error,
  };
};

export default useLeads;
