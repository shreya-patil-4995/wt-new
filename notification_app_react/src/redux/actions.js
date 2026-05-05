export const addNotification = (message) => {
    return {
        type: "ADD_NOTIFICATION",
        payload: message
    };
};

export const removeNotification = (index) => {
    return {
        type: "REMOVE_NOTIFICATION",
        payload: index
    };
};