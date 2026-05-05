const initialState = {
    products: [
        { name: "Laptop", category: "Electronics", price: 50000 },
        { name: "Phone", category: "Electronics", price: 20000 },
        { name: "Shirt", category: "Clothing", price: 1000 },
        { name: "Shoes", category: "Clothing", price: 2000 }
    ],
    filtered: []
};

const reducer = (state = initialState, action) => {

    switch (action.type) {

        case "FILTER_CATEGORY":
            return {
                ...state,
                filtered: state.products.filter(
                    p => p.category === action.payload
                )
            };

        case "FILTER_PRICE":
            return {
                ...state,
                filtered: state.products.filter(
                    p => p.price <= action.payload
                )
            };

        case "RESET":
            return {
                ...state,
                filtered: state.products
            };
        case "ADD_PRODUCT":
            return {
                ...state,
                products: [...state.products, action.payload],
                filtered: [...state.products, action.payload]
            };
        default:
            return {
                ...state,
                filtered: state.products
            };
    }
};

export default reducer;