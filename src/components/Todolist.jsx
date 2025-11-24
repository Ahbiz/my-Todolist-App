import { useState } from "react";
export default function Todolist() {
  const [inputText, setInputText] = useState("");
  const [todoTasks, setTodoTasks] = useState([]);
  function handleAddTask() {
    if (inputText.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: inputText,
    };
    setTodoTasks([...todoTasks, newTask]);
    setInputText("");
  }
  function handleDel(id) {
    const updatedTask = todoTasks.filter((todo) => todo.id !== id);
    setTodoTasks(updatedTask);
  }
  return (
    <div>
      <input
        onChange={(e) => setInputText(e.target.value)}
        type="text"
        value={inputText}
      />
      <button onClick={handleAddTask}>Add task</button>
      {todoTasks.map((todo) => (
        <div key={todo.id}>
          <span>{todo.text}</span>
          <button onClick={() => handleDel(todo.id)}>remove</button>
        </div>
      ))}
    </div>
  );
}
