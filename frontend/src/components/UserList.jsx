import { useState } from "react";

export default function UserList({ users, books = [], onDelete, onEdit, onView = () => {}, onAssign = () => {} }) {
    const [selected, setSelected] = useState({});
    if (!users.length) {
        return <div className="empty-state">No members yet. Add your first one above.</div>;
    }

    return (
        <div className="card-grid">
            {users.map((user) => (
                <article className="record-card" key={user._id}>
                    <div className="record-card-punch" aria-hidden="true" />

                    <div className="record-card-body">
                        <p className="record-id">No. {user._id}</p>
                        <h3>{user.name}</h3>
                        <p className="record-sub">{user.email}</p>

                        <div className="record-tags">
                            <span className="tag">{user.city || "No city set"}</span>
                            <span className={`tag ${user.isStudent ? "tag-accent" : ""}`}>
                                {user.isStudent ? "Student" : "Non-student"}
                            </span>
                            {Number.isFinite(user.age) && user.age > 0 ? (
                                <span className="tag">Age {user.age}</span>
                            ) : null}
                        </div>
                    </div>

                    <div className="card-actions" style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                        <div style={{display: 'flex', gap: 8}}>
                            <button type="button" className="ghost-button" onClick={() => onEdit(user)}>
                                Edit
                            </button>
                            <button type="button" className="danger-button" onClick={() => onDelete(user._id)}>
                                Remove
                            </button>
                            <button type="button" className="view-button" onClick={() => onView(user)}>Show books</button>
                        </div>

                        <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
                            <select
                                value={selected[user._id] || ""}
                                onChange={(e) => setSelected((s) => ({ ...s, [user._id]: e.target.value }))}
                                style={{flex: 1}}
                            >
                                <option value="">Assign / transfer book…</option>
                                {books
                                    .map((b) => (
                                        <option key={b._id} value={b._id}>
                                            {b.title}{b.author ? ` — ${b.author}` : ""}{b.owner ? ` (owned)` : ""}
                                        </option>
                                    ))}
                            </select>
                            <button
                                type="button"
                                className="ghost-button"
                                disabled={!selected[user._id]}
                                onClick={() => {
                                    if (!selected[user._id]) return;
                                    onAssign(selected[user._id], user);
                                    setSelected((s) => ({ ...s, [user._id]: "" }));
                                }}
                            >
                                Assign
                            </button>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}