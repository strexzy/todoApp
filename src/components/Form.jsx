import { useForm } from "react-hook-form";
import { useContext, useEffect } from "react";
import { useRef } from "react";
import TodoContext from "../context/TodoContext";
import styles from "../styles/Form.module.css";

function Form() {
  const { postData } = useContext(TodoContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({ mode: "onTouched" });

  const inputRef = useRef(null);

  useEffect(() => {
    const input = inputRef.current;
    if (input) {
      input.focus();
    }
  }, []);

  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        await postData(data.title, data.body);
      })}
      className={styles.form}
    >
      <div className={styles.form__inner_wrapper}>
        <label htmlFor="title" className={styles.form__title__label}>
          Заголовок
        </label>
        <input
          {...register("title", {
            required: "Заголовок обязателен",
            maxLength: {
              value: 32,
              message: "Максимальная длинна заголовка 32 символа",
            },
          })}
          id="title"
          type="text"
          className={styles.form__title__input}
          ref={inputRef}
        />
        {errors.title && (
          <p className={styles.form__title__error}>{errors.title.message}</p>
        )}
        <label htmlFor="body" className={styles.form__body__label}>
          Текст задания
        </label>
        <input
          {...register("body", {
            required: "Текст задания обязателен",
            maxLength: {
              value: 52,
              message: "Максимальная текста задания 52 символа",
            },
          })}
          id="body"
          type="text"
          className={styles.form__body__input}
        />
        {errors.body && (
          <p className={styles.form__body__error}>{errors.body.message}</p>
        )}
        <button
          disabled={!isValid || isSubmitting ? true : false}
          type="submit"
          className={styles.form__submit}
        >
          {isSubmitting ? "Отправляется..." : "Отправить"}
        </button>
      </div>
    </form>
  );
}

export default Form;
