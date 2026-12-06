export default function BookList({ books, onDelete, onEdit }) {
    if (!books.length) {
        return <div className="empty-state">No books yet. Add your first one above.</div>;
    }

    return (
        <div className="card-grid">
            {books.map((book) => {
                const ownerLabel =
                    typeof book.owner === "object" && book.owner !== null
                        ? `${book.owner.name || "Unnamed member"}${book.owner.email ? ` · ${book.owner.email}` : ""}`
                        : book.owner || "Unassigned";

                return (
                    <article className="record-card" key={book._id}>
                        <div className="record-card-punch" aria-hidden="true" />

                        <div className="record-card-body">
                            <p className="record-id">Call No. {book._id}</p>
                            <h3>{book.title}</h3>
                            {book.author ? (
                                <p className="record-sub">{book.author}</p>
                            ) : (
                                <p className="record-sub muted">No author set</p>
                            )}

                            <div className="record-tags">
                                <span className="tag tag-accent">{ownerLabel}</span>
                            </div>
                        </div>

                        <div className="card-actions">
                            <button type="button" className="ghost-button" onClick={() => onEdit(book)}>
                                Edit
                            </button>
                            <button type="button" className="danger-button" onClick={() => onDelete(book._id)}>
                                Delete
                            </button>
                            
                        </div>
                    </article>
                );
            })}
        </div>
    );
}