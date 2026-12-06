const BASE_URL = "/books";

const readJson = async (res) => {
    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new Error(data?.message || "Something went wrong");
    }

    return data;
};

export const getBooks = async () => {
    const res = await fetch(BASE_URL);
    return readJson(res);
};

export const getBookById = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    return readJson(res);
};

export const createBook = async (book) => {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book)
    });

    return readJson(res);
};

export const updateBook = async (id, book) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book)
    });

    return readJson(res);
};

export const deleteBook = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    });

    return readJson(res);
};