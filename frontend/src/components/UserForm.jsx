import { useState } from "react";

export default function UserForm({ onSave, initialUser, submitLabel = "Save user" }) {
    const [name, setName] = useState(initialUser?.name ?? "");
    const [email, setEmail] = useState(initialUser?.email ?? "");
    const [age, setAge] = useState(initialUser?.age ?? "");
    const [city, setCity] = useState(initialUser?.city ?? "");
    const [isStudent, setIsStudent] = useState(initialUser?.isStudent ?? false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        await onSave({
            name: name.trim(),
            email: email.trim(),
            age: Number(age),
            city: city.trim(),
            isStudent
        });

        setName("");
        setEmail("");
        setAge("");
        setCity("");
        setIsStudent(false);
    };

    const isEditMode = Boolean(initialUser);

    return (
        <form className="record-form" onSubmit={handleSubmit}>
            <label>
                <span>Name</span>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Example: Ali"
                    required
                />
            </label>

            <label>
                <span>Email</span>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Example: ali@example.com"
                    required
                />
            </label>

            <label>
                <span>Age</span>
                <input
                    type="number"
                    min="0"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                />
            </label>

            <label>
                <span>City</span>
                <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Example: Cairo"
                    required
                />
            </label>

            <label className="checkbox-row">
                <input
                    type="checkbox"
                    checked={isStudent}
                    onChange={(e) => setIsStudent(e.target.checked)}
                />
                <span>Is student</span>
            </label>

            <div className="form-footer">
                <button type="submit" className="primary-button">
                    {submitLabel}
                </button>
                {isEditMode ? <p className="form-note">Editing an existing member.</p> : null}
            </div>
        </form>
    );
}