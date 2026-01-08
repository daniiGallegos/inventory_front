import http from './index';
import { API_PRODUCTS_EXAMPLE }from '../data/dataDummy/products';

const useAPI = process.env.REACT_USE_API === true || false;

export const getProducts = () => {
    return useAPI
        ? http().get('/products',{
            headers:{},
            params: {}
        })
        :
        Promise.resolve({
             data: API_PRODUCTS_EXAMPLE
        });
}