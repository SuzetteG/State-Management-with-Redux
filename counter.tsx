import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './redux/store';
import { ADD_TODO, REMOVE_TODO } from './redux/todoReducer';

const Counter = () => {
   const todos = useSelector((state: RootState) => state.todos);
   const dispatch = useDispatch<AppDispatch>();

   return (
      <div>
         <h1>Todos: {todos.length}</h1>
         <button onClick={() => dispatch({ type: ADD_TODO, payload: `Todo ${todos.length + 1}` })}>
            Add Todo
         </button>
         <button
            onClick={() => {
               if (todos.length > 0) {
                  dispatch({ type: REMOVE_TODO, payload: todos[todos.length - 1].id });
               }
            }}
         >
            Remove Last Todo
         </button>
      </div>
   );
};

export default Counter;