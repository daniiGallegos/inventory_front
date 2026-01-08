import { updateProducts } from '../store/actions/product';
import { getProducts } from '../services';
import store from '../store/store';

export const getDataProducts = async () => {
    const { data: outputProducts } = await getProducts();
    store.dispatch(updateProducts(outputProducts));
}