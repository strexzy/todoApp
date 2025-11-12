import { useContext, useState } from "react";
import TodoContext from "../context/TodoContext";
import { useParams } from "react-router";
import styles from "../styles/Todo.module.css";

function Todo() {
  const [isLoading, setIsLoading] = useState(false);

  const { switchStatus } = useContext(TodoContext);
  const todo = useContext(TodoContext).todoList[useParams().id];

  const handleSwitch = async () => {
    setIsLoading(true);
    try {
      await switchStatus(todo.id, todo.title, todo.body, todo.status);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.todo}>
      <div className={styles.todo__inner_wrapper}>
        <h3 className={styles.todo__title}>{todo.title}</h3>
        <p className={styles.todo__body}>{todo.body}</p>
        <div className={styles.todo__status}>
          <div className={styles.todo__status__wrapper__done}>
            <p
              className={
                todo.status
                  ? `${styles.todo__status__done} ${styles.todo__status__active}`
                  : `${styles.todo__status__done}`
              }
            >
              Сделано
            </p>
          </div>
          <div className={styles.todo__status__wrapper__span}>
            <span className={styles.todo__status__span}></span>
          </div>
          <div className={styles.todo__status__wrapper__undone}>
            <p
              className={
                todo.status
                  ? `${styles.todo__status__undone}`
                  : `${styles.todo__status__undone} ${styles.todo__status__active}`
              }
            >
              Не сделано
            </p>
          </div>
        </div>
        <button
          disabled={isLoading ? true : false}
          onClick={handleSwitch}
          className="todo__switch"
        >
          Изменить статус
        </button>
        {isLoading ? "Zagruzka ..." : ""}
      </div>
    </div>
  );
}

export default Todo;
