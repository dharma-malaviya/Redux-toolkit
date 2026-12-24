import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY;
const KLIPY_KEY = import.meta.env.VITE_KLIPY_KEY;

export const fetchPhotos = async (query, page = 1, per_page = 20) => {
    const res = await axios.get('https://api.unsplash.com/search/photos', {
        params: { query, page, per_page },
        headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` }
    });

    return res.data;
}

export const fetchVideos = async (query, page = 1, per_page = 15) => {
    const res = await axios.get('https://pixabay.com/api/videos/', {
        params: {
            key: PIXABAY_KEY,
            q: query,
            page,
            per_page
        }
    });
    return res.data
}

export const fetchGIF = async (query, page = 1, per_page = 10) => {
    const res = await axios.get(`https://api.klipy.com/api/v1/${KLIPY_KEY}/gifs/search`, {
        params: {
            q: query,
            page,
            per_page
        }
    });
    return res.data;

}