import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/song",
    withCredentials: true,
});

export async function getSong(mood) {

    const response = await api.get(
        `/getSong?mood=${encodeURIComponent(mood)}`
    );

    if (Array.isArray(response.data.songs)) {
        return response.data.songs;
    }

    if (Array.isArray(response.data.song)) {
        return response.data.song;
    }

    if (response.data.song) {
        return [response.data.song];
    }

    return [];
}
