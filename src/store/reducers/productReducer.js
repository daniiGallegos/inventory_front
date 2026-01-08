import { PRODUCTS } from '../actions/product';

const initState = {
    productList: []
}

const productReducer = ( products = initState, action) => {

    switch (action.type) {
        case PRODUCTS:
            return {
                ...products,
                productList: action.payload
            }
        default:

            return products
    }
}

export default productReducer;