import axios from 'axios'
const api = axios.create({
    baseURL: "/api",
    headers: {
        "Content-Type": "application/json"
    }
})

export const analyzeText = async (text) => {
    try {
        const response = await api.post("/analyze", { essay: text });
        return response.data;
    } catch (error) {
        console.error("Error analyzing text:", error);
        throw error;
    }
}