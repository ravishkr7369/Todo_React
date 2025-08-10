import React from "react";
import { addTodo, updateTodo } from "../features/todo/todoSlice";
import { useDispatch } from "react-redux";

const AddToDo = ({ input, setInput, editId, setEditId }) => {
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
	// console.log(editId)

    if (editId) {
		// console.log("Editing Todo with ID:", editId);
      dispatch(updateTodo({ id: editId, text: input }));
      setEditId(null); // Clear edit mode
    } else {
      dispatch(addTodo(input));
    }

    setInput(""); // Clear input
  };

  return (
    <form onSubmit={handleSubmit} className="space-x-3 mt-12">
      <input
        className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        type="text"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg"
      >
        {editId ? "Update Todo" : "Add Todo"}
      </button>
    </form>
  );
};

export default AddToDo;
