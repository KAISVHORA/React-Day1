
function Pagination({ page, totalPages, onPageChange }) {

  if(totalPages <= 1) return null;

  const pages = getPageNumbers(page, totalPages);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        ← Previous
      </button>
      
      {pages.map((item, index) =>
        item === "..." ? (
          <span key={`dots- ${index}`} aria-hidden="true">…</span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={item === page ? "current" : ""}
          >
            {item}
          </button>
        )
      )}

      <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>
        Next →
      </button>
    </nav>
  );
}

function getPageNumbers(page, total) {
  if(total <= 7) return Array.from({length: total}, (_, i) => i + 1);

  const pages = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(total - 1, page + 1);

  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");

  pages.push(total);
  return pages;
}

export default Pagination;