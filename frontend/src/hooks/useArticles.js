import { useState, useEffect } from 'react';
import { fetchPublishedArticles } from '../services/articleService';

function useArticles() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let isMounted = true;

        async function loadArticles() {
            try {
                const data = await fetchPublishedArticles();

                if (isMounted) {
                    setArticles(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadArticles();

        return () => {
            isMounted = false;
        };
    }, []);

    return { articles, loading, error };
}

export default useArticles;