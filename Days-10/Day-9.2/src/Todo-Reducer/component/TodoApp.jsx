import { useReducer, useState } from "react"
import { todoReducer } from "../reducers/todoReducer";


function TodoApp() {
    const [text, setText] = useState("");
    const [todo, dispatch] = useReducer(todoReducer, []);

    // 1.ADD
    function handleAdd(e) {
        e.preventDefault();

        if (!text.trim()) return;

        //Create ID BEFORE dispatching
        const newTodo = {
            id: crypto.randomUUID(),
            text: text.trim(),
            completed: false,
        };

        console.log("Adding todo:", newTodo);

        dispatch({
            type: "ADD",
            payload: newTodo,
        });

        setText("");
    }

    //2.TOGGLE

    function handleToggle(id) {
        console.log("Toggle ID:", id);

        dispatch({
            type: "TOGGLE",
            payload: id,
        })
    }

    // 3. DELETE
    function handleDeleted(id) {
        console.log("Delete ID:", id);

        dispatch({
            type: "DELETE",
            payload: id,
        });
    }

    // 4. CLEAR COMPLETED

    function handleClearCompleted() {
        console.log("Clearing compeleted todos");

        dispatch({
            type: "CLEAR_COMPLETED"
        })
    }

    const compeletedCount = todo.filter(
        (todo) => todo.completed
    ).length;


    const remainingCount = todo.length - compeletedCount;

    return (
        <main className="todo-container">
            <div className="cards my-[30px] rounded-[15px] bg-white px-[10px] py-[25px] shadow-lg shadow-blue-500/50">
                <h1 className="text-[20px] font-semibold text-blue-600">My Tasks</h1>
                <p className="py-[10px] text-black">Organize your daily learning</p>
                <form className="mt-[10px]" onSubmit={handleAdd}>
                    <input
                        type="text"
                        placeholder="Enter a new task..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="mr-2 rounded-[10px] border border-blue-500 bg-white px-[15px] py-[10px] text-black placeholder-gray-500 focus:outline-none"
                    />
                    <button type="submit" disabled={!text.trim()} className="cursor-pointer rounded-[10px] bg-blue-600 px-[15px] py-[10px] font-semibold text-white">
                        + Add
                    </button>
                </form>

                <div className="p-[5px]">
                    <span className="text-blue-600">Total: <span className="text-black">{todo.length}</span></span>
                    <span className="pl-[5px] text-blue-600">Completed: <span className="text-black">{compeletedCount}</span></span>
                    <span className="pl-[5px] text-blue-600">Remaining: <span className="text-black">{remainingCount}</span></span>
                </div>

                {todo.length === 0 ? (
                    <p className="my-[10px] text-black">No tasks yet.</p>
                ) : (
                    <ul>
                        {todo.map((todo) => (
                            <li key={todo.id}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={todo.completed}
                                        onChange={() => handleToggle(todo.id)}
                                    />

                                    <span className="text-black">{todo.text}</span>
                                </label>

                                <button className="my-[3px] mr-[3px] ml-[20px] cursor-pointer border border-red-600 px-[8px] py-[2px] text-red-600" onClick={() => handleDeleted(todo.id)}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <button
                    className="my-[20px] cursor-pointer rounded-[10px] border-2 border-green-600 px-[10px] py-[5px] font-semibold text-green-600"
                    onClick={handleClearCompleted}
                    disabled={compeletedCount === 0}
                >
                    Clear Compeleted
                </button>
            </div>
        </main>
    )
}

export default TodoApp