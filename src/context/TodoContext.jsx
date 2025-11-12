import { createContext } from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const TodoContext = createContext([]);

export const TodoProvider = ({ children }) => {
  const [todoList, setTodoList] = useState([]);

  const url = "https://68da1f2623ebc87faa2f03cb.mockapi.io/todos";

  const fetchData = async () => {
    try {
      const response = await axios.get(url);
      setTodoList(response.data);
    } catch (error) {
      alert(error);
    }
  };

  const postData = async (todoTitle, todoBody) => {
    try {
      await axios.post(url, {
        title: todoTitle,
        body: todoBody,
        status: false,
      });
      await fetchData();
    } catch (error) {
      alert(error);
    }
  };

  const switchStatus = async (todoId, todoTitle, todoBody, todoStatus) => {
    try {
      await axios.put(url + `/${todoId}`, {
        id: todoId,
        title: todoTitle,
        body: todoBody,
        status: !todoStatus,
      });
      await fetchData();
    } catch (error) {
      alert(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <TodoContext.Provider
      value={{ todoList, fetchData, postData, switchStatus }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContext;
