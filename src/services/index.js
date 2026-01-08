import axios from 'axios';
import store from '../store/store';

const http = (debugError=true) => {
    const config = {
        baseURL: process.env.REACT_API_URL
    }

    const instance = axios.create(config);
    instance.interceptors.response.use(null, error =>{return error.response})
    return instance;
};

export { getProducts } from './product';
export default http;