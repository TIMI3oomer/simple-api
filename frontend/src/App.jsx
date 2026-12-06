import { useEffect, useState, useCallback, useRef } from "react";
import UserForm from "./components/UserForm.jsx";
import UserList from "./components/UserList.jsx";
import BookForm from "./components/BookForm.jsx";
import BookList from "./components/BookList.jsx";
import { UsersApi, BooksApi } from "./api/client.js";

const TABS = [
    { id: "users", label: "Members", drawerLabel: "M — Members" },
    { id: "books", label: "Books", drawerLabel: "B — Books" }
];

export default function App() {
    const [activeTab, setActiveTab] = useState("users");

    const [users, setUsers] = useState([]);
    const [books, setBooks] = useState([]);

    const [usersLoading, setUsersLoading] = useState(true);
    const [booksLoading, setBooksLoading] = useState(true);

    const [editingUser, setEditingUser] = useState(null);
    const [editingBook, setEditingBook] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedUserBooks, setSelectedUserBooks] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);

    const [banner, setBanner] = useState(null); 

    const flashTimer = useRef(null);

    const flash = useCallback((type, text) => {
        setBanner({ type, text });
        if (flashTimer.current) {
            clearTimeout(flashTimer.current);
        }
        flashTimer.current = setTimeout(() => {
            setBanner(null);
            flashTimer.current = null;
        }, 3500);
    }, []);

    useEffect(() => {
        return () => {
            if (flashTimer.current) {
                clearTimeout(flashTimer.current);
            }
        };
    }, []);

    const loadUsers = useCallback(async () => {
        setUsersLoading(true);
        try {
            const data = await UsersApi.list();
            setUsers(Array.isArray(data) ? data : data?.users ?? []);
        } catch (err) {
            flash("error", err.message);
        } finally {
            setUsersLoading(false);
        }
    }, [flash]);

    const loadBooks = useCallback(async () => {
        setBooksLoading(true);
        try {
            const data = await BooksApi.list();
            setBooks(Array.isArray(data) ? data : data?.books ?? []);
        } catch (err) {
            flash("error", err.message);
        } finally {
            setBooksLoading(false);
        }
    }, [flash]);

    useEffect(() => {
        let cancelled = false;

        const initializeData = async () => {
            try {
                const [usersData, booksData] = await Promise.all([
                    UsersApi.list(),
                    BooksApi.list()
                ]);

                if (cancelled) {
                    return;
                }

                setUsers(Array.isArray(usersData) ? usersData : usersData?.users ?? []);
                setBooks(Array.isArray(booksData) ? booksData : booksData?.books ?? []);
            } catch (err) {
                if (!cancelled) {
                    flash("error", err.message);
                }
            } finally {
                if (!cancelled) {
                    setUsersLoading(false);
                    setBooksLoading(false);
                }
            }
        };

        void initializeData();

        return () => {
            cancelled = true;
        };
    }, [flash]);

    const handleViewUserBooks = (user) => {
        if (!user) return;
        const owned = books.filter((b) => {
            if (b.owner && typeof b.owner === "object") {
                return b.owner._id === user._id || b.owner === user._id;
            }
            return b.owner === user._id || b.owner === user.name || b.owner === user.email;
        });

        setSelectedUser(user);
        setSelectedUserBooks(owned);
    };

    const closeUserBooks = () => {
        setSelectedUser(null);
        setSelectedUserBooks([]);
        setSelectedBook(null);
    };

    const openBookDetails = (book) => {
        setSelectedBook(book || null);
    };

    const handleSaveUser = async (payload) => {
        try {
            if (editingUser) {
                const updatedUserResp = await UsersApi.update(editingUser._id, payload);
                const updatedUser = (updatedUserResp && typeof updatedUserResp === 'object')
                    ? updatedUserResp
                    : { ...editingUser, ...payload };

                const owned = books.filter((b) => {
                    if (b.owner && typeof b.owner === 'object') return b.owner._id === editingUser._id;
                    return b.owner === editingUser._id || b.owner === editingUser.name || b.owner === editingUser.email;
                });

                if (owned.length) {
                    await Promise.all(
                        owned.map((b) => BooksApi.update(b._id, { ...b, owner: updatedUser }))
                    );
                }

                flash("success", "Member updated.");
            } else {
                await UsersApi.create(payload);
                flash("success", "Member added.");
            }
            setEditingUser(null);
            await loadUsers();
            await loadBooks();
        } catch (err) {
            flash("error", err.message);
        }
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm("Remove this member? This can't be undone.")) return;
        try {
            await UsersApi.remove(id);
            flash("success", "Member removed.");
            if (editingUser?._id === id) setEditingUser(null);
            const owned = books.filter((b) => {
                if (b.owner && typeof b.owner === 'object') return b.owner._id === id;
                return b.owner === id || b.owner === users.find(u => u._id === id)?.name || b.owner === users.find(u => u._id === id)?.email;
            });

            if (owned.length) {
                await Promise.all(
                    owned.map((b) => BooksApi.update(b._id, { ...b, owner: null }))
                );
            }

            await loadUsers();
            await loadBooks();
        } catch (err) {
            flash("error", err.message);
        }
    };

    const handleAssignBookToUser = async (bookId, user) => {
        try {
            const book = books.find((b) => b._id === bookId);
            if (!book) {
                flash("error", "Book not found.");
                return;
            }
            const ownerObj = book.owner && typeof book.owner === "object" ? book.owner : null;
            const ownerId = ownerObj ? ownerObj._id : book.owner;

            if (ownerId && ownerId === user._id) {
                flash("error", "Book is already assigned to this member.");
                return;
            }

            if (ownerId) {
                const ownerLabel = ownerObj ? (ownerObj.name || ownerObj.email || ownerId) : ownerId;
                const confirmed = window.confirm(
                    `This book is currently owned by ${ownerLabel}. Transfer to ${user.name}?`
                );
                if (!confirmed) return;
            }

            const updated = { ...book, owner: user };
            await BooksApi.update(bookId, updated);
            flash("success", ownerId ? "Book transferred to member." : "Book assigned to member.");
            await loadBooks();
            if (selectedUser) {
                handleViewUserBooks(selectedUser);
            }
            if (selectedUser && selectedUser._id === user._id) {
                handleViewUserBooks(user);
            }
        } catch (err) {
            flash("error", err.message);
        }
    };

    const handleUnassignBook = async (bookId) => {
        try {
            const book = books.find((b) => b._id === bookId);
            if (!book) {
                flash("error", "Book not found.");
                return;
            }

            const updated = { ...book, owner: null };
            await BooksApi.update(bookId, updated);
            flash("success", "Book unassigned from member.");
            await loadBooks();
            if (selectedUser) handleViewUserBooks(selectedUser);
        } catch (err) {
            flash("error", err.message);
        }
    };
    const handleSaveBook = async (payload) => {
        try {
            if (editingBook) {
                await BooksApi.update(editingBook._id, payload);
                flash("success", "Book updated.");
            } else {
                await BooksApi.create(payload);
                flash("success", "Book added.");
            }
            setEditingBook(null);
            await loadBooks();
        } catch (err) {
            flash("error", err.message);
        }
    };

    const handleDeleteBook = async (id) => {
        if (!window.confirm("Delete this book? This can't be undone.")) return;
        try {
            await BooksApi.remove(id);
            flash("success", "Book deleted.");
            if (editingBook?._id === id) setEditingBook(null);
            await loadBooks();
        } catch (err) {
            flash("error", err.message);
        }
    };

    const isUsersTab = activeTab === "users";

    return (
        <div className="app-shell">
            <aside className="drawer">
                <div className="drawer-brand">
                    <div>
                        <p className="drawer-title">Simple Api</p>
                        <p className="drawer-subtitle">Catalog &amp; membership desk</p>
                    </div>
                </div>

                <nav className="drawer-nav">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            className={`drawer-tab ${activeTab === tab.id ? "drawer-tab-active" : ""}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.drawerLabel}
                        </button>
                    ))}
                </nav>

                <div className="drawer-counts">
                    <div>
                        <p className="drawer-count-num">{users.length}</p>
                        <p className="drawer-count-label">Members</p>
                    </div>
                    <div>
                        <p className="drawer-count-num">{books.length}</p>
                        <p className="drawer-count-label">Books</p>
                    </div>
                </div>
            </aside>

            <main className="content">
                {banner ? (
                    <div className={`banner banner-${banner.type}`} role="status">
                        {banner.text}
                    </div>
                ) : null}

                {isUsersTab ? (
                    <section>
                        <header className="section-header">
                            <div>
                                <p className="eyebrow">Membership index</p>
                                <h1>Members</h1>
                            </div>
                        </header>

                        {selectedUser ? (
                            <div
                                className="modal-overlay"
                                style={{
                                    position: "fixed",
                                    inset: 0,
                                    background: "rgba(0,0,0,0.45)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    zIndex: 1200
                                }}
                                onClick={closeUserBooks}
                            >
                                <div
                                    role="dialog"
                                    aria-modal="true"
                                    className="modal user-books-modal"
                                    style={{
                                        background: "#fff",
                                        width: "92%",
                                        maxWidth: 900,
                                        maxHeight: "80vh",
                                        borderRadius: 8,
                                        padding: 16,
                                        display: "flex",
                                        gap: 16,
                                        overflow: "hidden"
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div style={{flex: "0 0 40%", overflowY: "auto", paddingRight: 12, borderRight: "1px solid #eee"}}>
                                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8}}>
                                            <div>
                                                <strong>{selectedUser.name}</strong>
                                                <div className="muted">Books owned</div>
                                            </div>
                                            <div>
                                                <button type="button" className="link-button" onClick={closeUserBooks}>
                                                    Close
                                                </button>
                                            </div>
                                        </div>

                                        {selectedUserBooks.length ? (
                                            <ul style={{listStyle: "none", padding: 0, margin: 0}}>
                                                {selectedUserBooks.map((b) => (
                                                    <li
                                                        key={b._id}
                                                        style={{padding: "10px 6px", borderBottom: "1px solid #f4f4f4", cursor: "pointer", display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}
                                                    >
                                                        <div onClick={() => openBookDetails(b)} style={{flex: 1}}>
                                                            <div style={{fontWeight: 600}}>{b.title}</div>
                                                            <div className="muted" style={{fontSize: 12}}>{b.author || "No author"}</div>
                                                        </div>
                                                        <div style={{marginLeft: 12}}>
                                                            <button
                                                                type="button"
                                                                className="danger-button"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    if (!window.confirm("Take this book from the member?")) return;
                                                                    handleUnassignBook(b._id);
                                                                }}
                                                            >
                                                                Take
                                                            </button>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <div className="empty-state">This member doesn't own any books.</div>
                                        )}
                                    </div>

                                    <div style={{flex: "1 1 60%", overflowY: "auto", paddingLeft: 12}}>
                                        {selectedBook ? (
                                            <div>
                                                <h3 style={{marginTop: 0}}>{selectedBook.title}</h3>
                                                {selectedBook.author ? (
                                                    <p className="muted">{selectedBook.author}</p>
                                                ) : null}

                                                <p>
                                                    <strong>Call No:</strong> {selectedBook._id}
                                                </p>

                                                <p>
                                                    <strong>Owner:</strong>{" "}
                                                    {selectedBook.owner && typeof selectedBook.owner === "object"
                                                        ? `${selectedBook.owner.name || "Unnamed member"}${selectedBook.owner.email ? ` · ${selectedBook.owner.email}` : ""}`
                                                        : selectedBook.owner || "Unassigned"}
                                                </p>

                                                <div style={{marginTop: 12}}>
                                                    <p className="muted">{selectedBook.description || "No description available."}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="empty-state">Select a book to see details.</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : null}

                        <div className="workbench">
                            <div className="workbench-form">
                                <h2>{editingUser ? "Edit member" : "New member"}</h2>
                                <UserForm
                                    key={editingUser?._id ?? "new-user"}
                                    onSave={handleSaveUser}
                                    initialUser={editingUser}
                                    submitLabel={editingUser ? "Update member" : "Add member"}
                                />
                                {editingUser ? (
                                    <button
                                        type="button"
                                        className="link-button"
                                        onClick={() => setEditingUser(null)}
                                    >
                                        Cancel edit
                                    </button>
                                ) : null}
                            </div>

                            <div className="workbench-list">
                                {usersLoading ? (
                                    <div className="empty-state">Loading members…</div>
                                ) : (
                                    <UserList
                                        users={users}
                                        books={books}
                                        onDelete={handleDeleteUser}
                                        onEdit={setEditingUser}
                                        onView={handleViewUserBooks}
                                        onAssign={handleAssignBookToUser}
                                    />
                                )}
                            </div>
                        </div>
                    </section>
                ) : (
                    <section>
                        <header className="section-header">
                            <div>
                                <p className="eyebrow">Catalog index</p>
                                <h1>Books</h1>
                            </div>
                        </header>

                        <div className="workbench">
                            <div className="workbench-form">
                                <h2>{editingBook ? "Edit book" : "New book"}</h2>
                                <BookForm
                                    key={editingBook?._id ?? "new-book"}
                                    onSave={handleSaveBook}
                                    initialBook={editingBook}
                                    submitLabel={editingBook ? "Update book" : "Add book"}
                                />
                                {editingBook ? (
                                    <button
                                        type="button"
                                        className="link-button"
                                        onClick={() => setEditingBook(null)}
                                    >
                                        Cancel edit
                                    </button>
                                ) : null}
                            </div>

                            <div className="workbench-list">
                                {booksLoading ? (
                                    <div className="empty-state">Loading books…</div>
                                ) : (
                                    <BookList books={books} onDelete={handleDeleteBook} onEdit={setEditingBook} />
                                )}
                            </div>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}