import { createSlice, nanoid } from "@reduxjs/toolkit";


const initialState = {
	todos: [
		{
			id: nanoid(),
			text: "apple",
		}
	]
}

export const todoSlice = createSlice({
	name: "todo",
	initialState,
	reducers: {
		addTodo: (state, action) => {
			const todo = {
				id: nanoid(),
				text: action.payload,
			}
			// console.log(todo);
			state.todos.push(todo);

		},
		removeTodo: (state,action) => {
			// console.log(action.payload)
			state.todos=state.todos.filter((curElem)=>curElem.id!=action.payload)
		 },

		 updateTodo: (state,action) => {
			const {id,text}=action.payload;
			const existingTodo=state.todos.find((curElem)=>curElem.id===id);
			if(existingTodo){
				existingTodo.text=text;
			}
		 }	
	}
})


export const {addTodo,removeTodo,updateTodo}=todoSlice.actions;
export default todoSlice.reducer;