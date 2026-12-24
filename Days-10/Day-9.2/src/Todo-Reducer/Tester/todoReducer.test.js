// import { todoReducer } from "../reducers/todoReducer";


// let state = [];

// // TEST 1 — Add first todo
// state = todoReducer(state, {
//     type: "ADD",
//     payload: {
//         id: 1,
//         text: "Learn JavaScript",
//         completed: false,
//     },
// });

// console.log("TEST 1 - ADD:", state);
// console.assert(state.length === 1, "ADD failed");

// // TEST 2 — Add second todo
// state = todoReducer(state, {
//     type: "ADD",
//     payload: {
//         id: 1,
//         text: "Learn React",
//         completed: false,
//     },
// })

// console.log("TEST 2 - ADD:", state);
// console.assert(state.length === 2, " Second ADD failed");

// // TEST 3 — Toggle first todo

// state = todoReducer(state, {
//     type: "TOGGLE",
//     payload: 1,
// });

// console.log("TEST 4 - TOGGLE:", state);
// console.assert(state[0].completed === true, "TOGGLE failed");

// // TEST 4 — Toggle again
// state = todoReducer(state, {
//     type: "DELETE",
//     payload: 1,
// })
// console.log("TEST 4 - TOGGLE AGAIN:", state);
// console.assert(state[0].completed === true, "TOGGLE failed");

// // TEST 5 — Delete second todo
// state = todoReducer(state, {
//     type: "DELETE",
//     payload: 2,
// })
// console.log("TEST 5 - DELETE:", state);
// console.assert(state.length === 1 && state[0].id === 1, "DELETE failed");

// // TEST 6 — Complete remaining todo
// state = todoReducer(state, {
//     type: "TOGGLE",
//     payload: 1,
// });

// console.log("TEST 6 - COMPLETE:", state);
// console.assert(state[0].completed === true);

// // TEST 7 — Clear completed todos
// state = todoReducer(state, {
//     type: "CLEAR_COMPLETED",
// });

// console.log("TEST 7 - CLEAR_COMPLETED:", state);
// console.assert(
//     state.length === 0,
//     "CLEAR_COMPLETED failed"
// );

// // TEST 8 — Check immutability
// const originalState = [
//     { id: 3, text: "Learn Node.js", completed: false },
// ];

// const nextState = todoReducer(originalState, {
//     type: "TOGGLE",
//     payload: 3,
// });

// console.log("TEST 8 - Original:", originalState);
// console.log("TEST 8 - Updated:", nextState);

// console.assert(
//     originalState !== nextState &&
//     originalState[0].completed === false &&
//     nextState[0].completed === true,
//     "Immutability failed"
// );