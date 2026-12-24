

// Section A — MCQs (10 Marks)

// 1-What is the main purpose of Context?
// B. To share data with many components without passing props through every level.

// 2-Which hook reads a context value?
// B. useContext

// 3-What does a component receive from useContext if no Provider exists above it?
// B. The default value given to createContext.

// 4-Which of these is a valid action in useReducer?
// A. { type: "ADD_ITEM", payload: product }

// 5-What must a reducer return?
// C.The next state.

// 6-Which of these is NOT allowed inside a reducer?
// C. Calling fetch or writing to localStorage.

// 7-In const [state, dispatch] = useReducer(reducer, initial), what does dispatch do?
// A.Sends an action to the reducer.

// 8-Which is best stored as derived data rather than reducer state?
// B.The total price.

// 9-Why do we write a custom hook such as useCart()?
// B. To hide the context object, give a clean API, and throw a helpful error when the Provider is missing.

// 10-When a Context value changes, which components re-render?
// C. All components that consume that context.
