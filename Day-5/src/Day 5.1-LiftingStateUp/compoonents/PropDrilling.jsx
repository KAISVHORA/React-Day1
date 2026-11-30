import { useRef, useState } from "react"


function TaskForm({onAddTask}){
  const [title, Setitle] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(event){
    event.preventDefault();
    if(!title.trim()) return;

    onAddTask(title.trim());
    Setitle("");
    inputRef.current.focus();
  }

  return (
    <div onSubmit={handleSubmit}>
    <input
      value={title}
      onChange={(e) => Setitle(e.target.value)}
      placeholder="New task"
    />
    <button type="submit">Add</button>
    </div>
  )
}

function SearchBox(){
  const inputRef = useRef(null);

  function InputFocus(){
    return inputRef.current.focus();
  }
  
  return(
    <div>
      <input ref={inputRef} placeholder="Type here"/>
      <button onClick={InputFocus}>Focus the input</button>
      <TaskForm/>
    </div>
  )
};

function PropDrilling() {
  const [user] = useState({name: "Kais"});
  return (
    <>
      <Layout user={user}/>
      <SearchBox/>
    </>
  )
}
function Layout({user}) {
  return <Sidebar user={user}/>
}
function Sidebar({user}){
  return <Profile user={user}/>
}
function Profile({user}){
  return <p>Hello, {user.name}</p>
}
export default PropDrilling

