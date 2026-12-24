// — Day 5.2: Lifting State, Immutability, localStorage and useRef — Exercises and Assessment

import { useRef, useState } from "react";

// Section A — MCQs (10 Marks)

// 1-Two sibling components need the same data. Where should the state live?
// C. In their closest common parent.

// 2-How does a child component tell its parent that something happened?
// B. By calling a function received as a prop.

// 3-What is prop drilling?
// A.Passing props through intermediate components that do not use them.


// 4-Which of these is derived data?
// C. The number of completed tasks calculated from the list.

// 5-Which statement removes a task immutably?
// C. tasks.filter((t) => t.id !== id)

// 6-What is wrong with this code?
// B. It mutates state directly.

// 7-What does localStorage.setItem("tasks", tasks) store if tasks is an array of objects?
// B. JSON string automatically. wrong

// 8-Which is the correct lazy initialiser?
// B. useState(loadTasks)

// 9-Changing ref.current ...
// B. Does not trigger a re-render.

// 10-Which is the best use of useRef?
// B. Focusing an input after submitting a form.


// function Demo() {
//     const [count, setCount] = useState(0);

//     // function handleClick() {
//     //     setCount(count + 1);
//     //     setCount(count + 1);
//     //     setCount(count + 1);
//     // }
//     function handleClick() {
//         setCount((c) => c + 1);
//         setCount((c) => c + 1);
//         setCount((c) => c + 1);
//     }

//     return (
//         <div>
//             <h1>{count}</h1>
//             <button onClick={handleClick}>Button</button>
//         </div>
//     )
// }
// function Num() {
//     const a = [1, 2, 3];
//     const b = [...a, 4];
//     console.log(b);
//     // console.log(a.length + b.length);
//     return <h1>{a.length + b.length}</h1>
// }

// function City() {
//     const original = { name: "Asha", address: { city: "Pune" } };
//     const copy = { ...original };
//     copy.address.city = "Mumbai";
//     console.log(original.address.city);
//     return (
//         <>
//             <h1>{copy.name}</h1>
//             <h4>{copy.address.city}</h4>
//         </>
//     )
// }
// function Demos() {
//     const [click, setClick] = useState(0);
//     const clicks = useRef(0);

//     function handleClick(){
//         clicks.current += 1;
//         setClick(clicks.current);
//     }

//     return (
//         <>
//         <h2>{click}</h2>
//             <button onClick={handleClick}>
//             Clicked {click} times
//             </button>
//         </>
//     );
// }

// function Mcq() {
//     return (
//         <div>
//             <Demo />
//             <Num />
//             <City />
//             <Demos />
//         </div>
//     )
// }

// export default Mcq
