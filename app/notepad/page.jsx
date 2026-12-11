"use client"
import {useState, useEffect} from "react"
import supabase from "../../supabase"

export default function Note(){
  const [note, setNote] = useState([]);
  // const [loading, setLoading] = useState(true);

  
  // useEffect(() => {
  // const screenShow = JSON.parse(localStorage.getItem("notes"))
  // if(screenShow){
  //   const update = screenShow.map((items) => items.text.trim() !== "" ? {...items, isEdit : false}:items);
  //   setNote(update)
  // }
  // setLoading(false)
  // }, [])

  // const autoSave = (value) => {
  //   const onyRemove = value.filter((items) => items.text !== "");
  //   localStorage.setItem("notes", JSON.stringify(onyRemove))
  // }


useEffect(() => {
  const home = async() => {
    const {data} = await supabase.from('note').select('*');
    setNote((data || []).map((i) => ({...i, text : i.note, isEdit : false})));
  }
  home()
},[])
    
  


const add = async() => {
    const id = Date.now();
    setNote((prev) => [...prev, {id, text : "", isEdit : true}]);
   const {data, error} = await supabase.from('note').insert({id, note : ""});
  if (error) alert(`update error: ${error.message}`);
  }

  
  const clearAll = () => {
    if(note.length === 0) return;
    const con = confirm("are sure clearAll data?");
    if(con){
    // localStorage.removeItem("notes");
    setNote([])
    }
  }
  
  const del = async(id) => {
   // setNote((prev) => prev.filter((items) => items.id !== id));
    const next = note.filter((items) =>  items.id !== id);
    setNote(next)
    await supabase.from('note').delete().eq('id', id);
    // autoSave(next)
  } 

  const save = (id) => {
    const next = note.map((items) => items.id === id ? {...items, isEdit : !items.isEdit} : items);
    setNote(next)
    // autoSave(next)
  }


  const textChange = async(id, value) => {
    const next = note.map((items) => items.id === id ? {...items, text : value} : items);
    setNote(next);
    const {data, error} =  await supabase.from('note').update({note : value}).eq('id', id);
    if (error) alert(`update error: ${error.message}`);

    // autoSave(next);
  }
  
  return(
    <>
      <button onClick={() => add()}>+</button>
      <button onClick={() => clearAll()}>Clear All</button>
      {/*loading ? <h1>Loading...</h1> : note.length === 0 && <h1>Empty</h1>*/}      
      {note.map((curl, indx) => (
      <div key={curl.id}>
      <textarea placeholder={`Note ${indx + 1}`} readOnly={!curl.isEdit} value={curl.text} onChange={(e) => textChange(curl.id, e.target.value)}/>
        <button onClick={() => del(curl.id)}>Delete</button>
        {!curl.isEdit ? <button onClick={() => save(curl.id)}>Edit</button> : <button onClick={() => save(curl.id)}>Save</button>}
      </div>
      ))}
    </>
  )
}










// "use client";

// import { useState } from "react";

// export default function NotesApp() {
//   const [notes, setNotes] = useState([]);

//   const addNote = () => {
//     setNotes((prev) => [...prev, { id: Date.now(), text: "" }]);
//   };

//   const updateNote = (id, text) => {
//     setNotes((prev) =>
//       prev.map((note) => (note.id === id ? { ...note, text } : note))
//     );
//   };

//   const deleteNote = (id) => {
//     setNotes((prev) => prev.filter((note) => note.id !== id));
//   };

//   return (
//     <div>
//       <button onClick={addNote}>Add</button>

//       <div>
//         {notes.map((note) => (
//           <div key={note.id}>
//             <textarea
//               value={note.text}
//               onChange={(e) => updateNote(note.id, e.target.value)}
//             />
//             <button onClick={() => deleteNote(note.id)}>Delete</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



