import { useState, useEffect } from "react";
import Navbar from "./MyComponents/Navbar";
import "./App.css";
import Footer from "./MyComponents/Footer";
import Todos from "./MyComponents/Todos";
import AddTodo from "./MyComponents/AddTodo";
import { About } from "./MyComponents/about";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  let initTodo = localStorage.getItem("todoItems")
    ? JSON.parse(localStorage.getItem("todoItems"))
    : [];

  const [todoItems, setTodoItems] = useState(initTodo);

  const onDelete = (todo) => {
    const updatedTodos = todoItems.filter((e) => e !== todo);
    setTodoItems(updatedTodos);
  };

  const addTodo = (title, desc) => {
    const sno =
      todoItems.length === 0 ? 0 : todoItems[todoItems.length - 1].sno + 1;
    const myTodo = { sno, title, desc };
    setTodoItems([...todoItems, myTodo]);
  };

  useEffect(() => {
    localStorage.setItem("todoItems", JSON.stringify(todoItems));
  }, [todoItems]);

  return (
    <>
      <Navbar title="TodoList" isAllow={true} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <AddTodo addTodo={addTodo} />
              <Todos todos={todoItems} onDelete={onDelete} />
            </>
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
