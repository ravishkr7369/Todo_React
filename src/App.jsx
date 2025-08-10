import React, { useState } from "react";
import AddToDo from "./components/AddToDo";
import Todos from "./components/Todos";

const App = () => {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  return (
    <div>
      <AddToDo
        input={input}
        setInput={setInput}
        editId={editId}
        setEditId={setEditId}
      />
      <Todos setInput={setInput} setEditId={setEditId} />
    </div>
  );
};

export default App;
