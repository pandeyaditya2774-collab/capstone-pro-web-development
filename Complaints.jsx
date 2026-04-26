import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchComplaints } from "../features/complaints/complaintsSlice";
import Loader from "../components/Loader";
import ComplaintCard from "../components/ComplaintCard";
import SearchFilterBar from "../components/SearchFilterBar";
import Pagination from "../components/Pagination";
import useDebounce from "../hooks/useDebounce";

function Complaints() {
  const dispatch = useDispatch();
  const { complaints, loading, error } = useSelector((state) => state.complaints);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, 500);
  const itemsPerPage = 4;

  useEffect(() => {
    dispatch(fetchComplaints());
  }, [dispatch]);

  const filteredComplaints = useMemo(() => {
    let data = [...complaints];

    if (debouncedSearch) {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (category) {
      data = data.filter((item) => item.category === category);
    }

    if (status) {
      data = data.filter((item) => item.status === status);
    }

    if (sortOrder === "latest") {
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortOrder === "oldest") {
      data.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortOrder === "priority") {
      const order = { High: 1, Medium: 2, Low: 3 };
      data.sort((a, b) => order[a.priority] - order[b.priority]);
    }

    return data;
  }, [complaints, debouncedSearch, category, status, sortOrder]);

  const totalPages = Math.ceil(filteredComplaints.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedComplaints = filteredComplaints.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  if (loading) return <Loader />;
  if (error) return <p className="text-red-400">Error: {error}</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Complaint Management</h1>

      <SearchFilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        status={status}
        setStatus={setStatus}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {paginatedComplaints.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {paginatedComplaints.map((complaint) => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
}

export default Complaints;