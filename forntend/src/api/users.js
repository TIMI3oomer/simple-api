const BASE_URL = "/users";

const readJson = async (res) => {
    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new Error(data?.message || "Something went wrong");
    }

    return data;
};

export const getUsers = async () => {
    const res = await fetch(BASE_URL);
    return readJson(res);
};

export const getUserById = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    return readJson(res);
};

export const createUser = async (user) => {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    });

    return readJson(res);
};

export const updateUser = async (id ,user) => {
const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    });

    return readJson(res);
};

export const deleteUser = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    });

    return readJson(res);
};

export const creatUser = createUser;
