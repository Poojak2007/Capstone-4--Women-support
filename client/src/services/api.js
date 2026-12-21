
const BASE_URL = "http://localhost:5000/api";

const request = async (endpoint, options = {}, token = null) => {
    const headers = {
        ...options.headers
    };

    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || `Request failed: ${response.status}`);
    }

    return data;
};

const api = {
    // ADMIN LOGIN
    login: (credentials) =>
        request("/auth/login", {
            method: "POST",
            body: JSON.stringify(credentials)
        }),

    // GET ALL RESOURCES
    getAllResources: (filters = {}, token = null) => {
        const params = new URLSearchParams();

        if (filters.search) {
            params.append("search", filters.search);
        }

        if (filters.category) {
            params.append("category", filters.category);
        }

        const query = params.toString();

        return request(
            `/resources${query ? `?${query}` : ""}`,
            {},
            token
        );
    },

    // GET SINGLE RESOURCE
    getResourceById: (id) =>
        request(`/resources/${id}`),

    // ADD RESOURCE
    addResource: (resource, token) =>
        request(
            "/resources",
            {
                method: "POST",
                body: JSON.stringify(resource)
            },
            token
        ),

    // UPDATE RESOURCE
    updateResource: (id, resource, token) =>
        request(
            `/resources/${id}`,
            {
                method: "PUT",
                body: JSON.stringify(resource)
            },
            token
        ),

    // DELETE RESOURCE
    deleteResource: (id, token) =>
        request(
            `/resources/${id}`,
            {
                method: "DELETE"
            },
            token
        )
};

export default api;
