export const filterCategory = (category) => ({
    type: "FILTER_CATEGORY",
    payload: category
});

export const filterPrice = (price) => ({
    type: "FILTER_PRICE",
    payload: price
});

export const resetFilter = () => ({
    type: "RESET"
});

export const addProduct = (product) => ({
    type: "ADD_PRODUCT",
    payload: product
});