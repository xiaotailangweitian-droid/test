import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("");
  const [todos,setTodos] = useState([]);
  const [editIndex,setEditIndex] = useState(null);
  const [editText,setEditText] = useState("");
  const handleInput=(e)=>{
    setText(e.target.value);
  };

const handleAdd=()=>{
  setTodos([...todos,text])
  setText("");}
  const handleDelete=(index)=>{
    const newTodos=todos.filter((todos,i)=>{
      return i !== index;
    });
    setTodos(newTodos);
  };
  const handleEdit=(index)=>{
    setEditIndex(index);
    setEditText(todos[index]);};
  const handleEditInput=(e)=>{
    setEditText(e.target.value);
  };
  const handleSave=()=>{
    const newTodos=todos.map((todo,i)=>{
      return i!==editIndex?todo:editText;
    });
  };
  setTodos(newTodos);
  setEditIndex(null);
  }
  return(
    <>
    <h1>Todolist</h1>
    <input value={text} onChange={handleInput} placeholder="文字を入れて"/>
    <button onClick={handleAdd}>追加</button>
    
    <ul>
      {todos.map((todo,index)=>{
        return (
          <li key={index}>
            {editIndex === index?(
              <>
              <input value={editText} onChange={handleEditInput}/>
              <button onClick={handleSave}>保存</button>
            </>
            ):(
            <>
              {todo}
              <button onClick={()=>handleDelete(index)}>削除</button>
              <button onClick={()=>handleEdit(index)}>編集</button>
              <button>スイッチ</button>
            </>

            )}
          </li>
        );
      })}

    </ul>
    </>

  );






export default App
