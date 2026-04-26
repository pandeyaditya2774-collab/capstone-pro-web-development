function Pagination({ currentPage, totalPages, setCurrentPage }) {
  return (
    <div className="flex justify-center items-center gap-3 mt-8">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((prev) => prev - 1)}
        className="px-4 py-2 rounded-lg bg-slate-700 text-white disabled:opacity-50"
      >
        Prev
      </button>

      <span className="font-medium">
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage((prev) => prev + 1)}
        className="px-4 py-2 rounded-lg bg-slate-700 text-white disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;