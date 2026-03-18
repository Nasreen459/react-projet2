function Pagination({ total, currentPage, setPage }) {
  const pages = Math.ceil(total / 5);

  return (
    <div>
      <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
        Prev
      </button>

      <span>{currentPage}</span>

      <button disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}>
        Next
      </button>
    </div>
  );
}

export default Pagination;