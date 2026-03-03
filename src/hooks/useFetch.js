import { useState, useEffect } from "react";

export function useFetch(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async () => {

        const controller = new AbortController();
        const signal = controller.signal
        try {
            setLoading(true)
            setError(null)
            const response = await fetch(url, signal);

            if (!response.ok) {
                throw new Error(`Error:${response.status}`)
            }

            const result = await response.json()
            setData(result)
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
        return () => controller.abort
    }


    useEffect(() => {
        fetchData()
    }, { fetchData }, [url])
    return { data, error, loading }
}