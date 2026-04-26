function SearchFilterBar({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="grid md:grid-cols-4 gap-4 mb-6">
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-3 rounded-lg border"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-3 rounded-lg border"
      >
        <option value="">All Categories</option>
        <option value="Electricity">Electricity</option>
        <option value="Sanitation">Sanitation</option>
        <option value="Water Supply">Water Supply</option>
        <option value="Traffic">Traffic</option>
        <option value="Roads">Roads</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="p-3 rounded-lg border"
      >
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="p-3 rounded-lg border"
      >
        <option value="latest">Sort by Latest</option>
        <option value="oldest">Sort by Oldest</option>
        <option value="priority">Sort by Priority</option>
      </select>
    </div>
  );
}

export default SearchFilterBar;