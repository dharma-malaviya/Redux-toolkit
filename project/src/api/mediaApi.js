import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY;

export const fetchPhotos = () => {
    axios.get('https://api.unsplash.com/search/photos')
}