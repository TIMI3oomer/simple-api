import { useState } from "react";

export default function BookForm({ onSave, initialBook, submitLabel = "Save book" }) {
    const [title, setTitle] = useState(initialBook?.title ?? "");
    const [author, setAuthor] = useState(initialBook?.author ?? "");
    const [owner, setOwner] = useState(initialBook?.owner?._id ?? initialBook?.owner ?? "");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            title: title.trim(),
            author: author.trim()
        };

        const trimmedOwner = owner.trim();
        if (trimmedOwner) {
            payload.owner = trimmedOwner;
        }

        await onSave(payload);

        setTitle("");
        setAuthor("");
        setOwner("");
    };

    const isEditMode = Boolean(initialBook);

    return (
        <form className="record-form" onSubmit={handleSubmit}>
            <label>
                <span>Title</span>
                <input
                    placeholder="Example: Clean Code"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </label>

            <label>
                <span>Author</span>
                <input
                    placeholder="Example: Robert C. Martin"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
            </label>

            <label>
                <span>Owner ID</span>
                <input
                    placeholder="Optional: paste a user id"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                />
            </label>

            <div className="form-footer">
                <button type="submit" className="primary-button">
                    {submitLabel}
                </button>
                {isEditMode ? <p className="form-note">Editing an existing book.</p> : null}
            </div>
        </form>
    );
}