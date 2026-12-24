
export const initialState = { items: [] };

export function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const product = action.payload;
            const exists = state.items.some((items) => items.id === product.id);

            if (exists) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.id === product.id
                            ? { ...item, quantity: item.quantity + 1 } : item
                    )
                };
            }

            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        thumbnail: product.thumbnail,
                        quantity: 1
                    }
                ]
            };
        }
        case "REMOVE_ITEM":
            return {
                ...state,
                items: state.items.filter((item) => item.id !== action.payload)
            };

        case "INCREASE":
            return {
                ...state,
                items: state.items.map((item) =>
                    item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
                )
            };

        case "DECREASE":
            return {
                ...state,
                items: state.items.map((item) =>
                    item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
                )
                    .filter((item) => item.quantity > 0)
            }

        case "CLEAR":
            return initialState;

        default:
            throw new Error(`Unknown action type: $(action.type)`);
    }
}

export default cartReducer