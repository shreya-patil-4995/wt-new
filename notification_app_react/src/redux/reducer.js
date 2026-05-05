const initialState = {
    notifications: []
};

const reducer = (state = initialState, action) => {
    switch (action.type) {

        case "ADD_NOTIFICATION":
            return {
                ...state,
                notifications: [...state.notifications, action.payload]
            };

        case "REMOVE_NOTIFICATION":
            return {
                ...state,
                notifications: state.notifications.filter(
                    (_, i) => i !== action.payload
                )
            };

        default:
            return state;
    }
};

export default reducer;