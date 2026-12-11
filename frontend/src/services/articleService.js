const API_URL = 'http://localhost:5000/api/articles';

// Handle API responses
async function handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.');
    }

    return data;
}

// Fetch all published articles
export async function fetchPublishedArticles() {
    const response = await fetch(API_URL);
    return handleResponse(response);
}

// Fetch all articles, including drafts (admin)
export async function fetchAllArticles() {
    const response = await fetch(`${API_URL}/admin/all`);
    return handleResponse(response);
}

// Fetch one published article
export async function fetchArticleById(id) {
    const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`);
    return handleResponse(response);
}

// Create an article
export async function createArticle(article) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(article)
    });

    return handleResponse(response);
}

// Update an existing article
export async function updateArticle(id, article) {
    const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(article)
    });

    return handleResponse(response);
}

// Delete an article
export async function deleteArticle(id) {
    const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
        method: 'DELETE'
    });

    return handleResponse(response);
}