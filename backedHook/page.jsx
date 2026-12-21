// function============================

// "use client"
// import {Backend} from "./action"
// import {useState} from "react"
// export default function Home(){
//   const [likes, setLikes] = useState(10);
  
//   const Add = async() => {
//     const res = await Backend(likes)
//     if(!res?.succes){
//       alert (res.error)
//       return
//     }
//     setLikes(res.value)
//   }
    
//   return(
//     <>
//       <h1>{likes}</h1>
//       <button onClick={Add}>Add</button>
//     </>
//   )
// }



// useActionState=========================

// "use client"

// const itirible = {
//   items : [],
//   error : null
// }

// import {useState, useActionState} from "react"
// import {addTodo} from "./action"
// export default function State(){
//   const [text, setText] = useState("");
//   const [state, formAction, isPending] = useActionState(addTodo, itirible)

//   const handelSubmit = (data) => {
//     setText("");
//     return formAction(data)
//   }
  
//   return(
//     <>
//     <form action={handelSubmit}>
//       <input
//         type="text"
//         name="text"
//         placeholder="add..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         />
//       <button type="submit" disabled={isPending}>{isPending ? "Adding..." : "Add"}</button>
//     </form>
//       {state.error && <p style={{color : "red"}}>{state.error}</p>}
//     {state.items.map((items) => (<div key={items.id}><p>{items.value}</p> <button>delete</button> </div>))}
//     </>
//   )
// }


// useTransition=====================================


// "use client"
// import { useState, useTransition } from "react"
// import { addRow } from "./action"

// export default function Home() {
//   const [text, setText] = useState("");
//   const [rows, setRows] = useState([]);
//   const [isPending, startTransition] = useTransition();

//   const handleAdd = () => {
//     startTransition(async () => {
//       const res = await addRow(text);
//       if (res?.error) return alert(res.error);

//       setRows((prev) => [...prev, res.data]); // 1 by 1 table row add
//       setText("");
//     });
//   };

//   return (
//     <>
//       <input
//         type="text"
//         placeholder="typing..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <button type="button" onClick={handleAdd} disabled={isPending}>
//         {isPending ? "Adding..." : "Add"}
//       </button>

//       <table border="1" cellPadding="6">
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Name</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((item, i) => (
//             <tr key={item.id}>
//               <td>{i + 1}</td>
//               <td>{item.name}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </>
//   );
// }


// test=====================================


"use client"
import {addTodo} from "./action"
import {useState, useTransition} from "react"
export default function Home(){
  const [text, setText] = useState("");
  const [row, setRow] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleAdd = () => {
    startTransition(async () => {
      const res = await addTodo(text);
      if(res?.error) return alert(res.error);
      setRow((prev) => [res.data, ...prev])
      setText("")
    })
  }
  
  return(
    <>
      <input
        type="text"
        placeholder="add..."
        value={text}
        onChange={(e) => setText(e.target.value)}
         />
      <button onClick={handleAdd}>{isPending ? "Adding..." : "Add"}</button>
      {row?.map((item) => <p key={item.id}>{item.value}</p>)}
    </>
  )
}






