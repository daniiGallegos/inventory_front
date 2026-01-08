export const PRODUCTS = 'PRODUCTS'


export const updateProducts = (event) => dispatch => {
    dispatch({
        type: PRODUCTS,
        payload: event
    })
}