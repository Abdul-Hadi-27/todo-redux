import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/todoSlice";
import { toast } from "react-toastify";

const TodoInput = () => {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [description, setDescription] = useState("");
  const handleAddTodo = () => {
    if (text.trim() === "") return;

    dispatch(addTodo({ text, description }));
    toast('Task added successfully!')
    setText("");
    setDescription("");
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  return (
    <div className="flex items-center box justify-center">
      <div className="flex flex-col card mt-15 items-center justify-center gap-2">
        <h1 className="text-5xl text-[#665dce]  font-semibold head">TaskEase</h1>
        <p className="text-gray-400 text-lg mb-8 para">
          Your simple and elegant task manager.
        </p>
        <div className="bg-[#333333] h-75 w-170 rounded-xl flex flex-col ">
          <div className="flex flex-col items-center justify-center p-8 gap-y-4">
            <h1 className="text-xl w-full input-head font-semibold">
              
              <span className="text-2xl font-bold">+</span> Add a new Task
            </h1>
            <input
              value={text}
              onChange={(e) => {
                setText(e.target.value);
              }}
              className="w-full input-box outline-none py-2 border border-gray-700 rounded-xl px-4 bg-[#292929]"
              type="text"
              placeholder="Task title"
              required
              onKeyDown={handleKeyDown}
            />
            <textarea
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
              }}
              className="w-full text-box  outline-none border border-gray-700 py-4 px-4 bg-[#292929] rounded-xl"
              placeholder="Task description (optional)"
            ></textarea>
            <button
              disabled={text.trim() === ""}
              onClick={handleAddTodo}
              className={`text-white w-full add-btn px-5 py-2 rounded-xl font-semibold transition
    ${
      text.trim() === ""
        ? "bg-gray-500 cursor-not-allowed"
        : "bg-[#473D8A] cursor-pointer hover:bg-[#453C81] active:scale-95"
    }`}
            >
              Add Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoInput;
