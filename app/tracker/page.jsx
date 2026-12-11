"use client"
import {useState, useEffect, useRef} from "react";
import supabase from "../../supabase";

export default function Tracker(){
const [input, setInput] = useState("");
const [input2, setInput2] = useState("")
const [arr, setArr] = useState([])
const [money, setMoney] = useState(0)
const [editId, setEditId] = useState(null) 
const [text, setText] = useState("")
const [numbers, setNumbers] = useState("")
const [loading, setLoading] = useState(true)

  const ref = useRef(null);
useEffect(() => {
  if(ref !== null){
    ref.current?.focus();
  } 
},[editId])

  // // localStorage
  // const local = (data) => {
  //   if(arr){ 
  //   localStorage.setItem("data", JSON.stringify(data))
  //   }
  // }

  // useEffect(() => {
  //   const save = localStorage.getItem("data");
  //   if(save){
  //     let normal = JSON.parse(save) || [];
  //     setArr(normal);
  //     setMoney(normal.reduce((acum, curl) => acum + Number(curl.num), 0))
  //   }
  // },[])


  useEffect(() => {
    const render = async() => {
      const {data, error} = await supabase.from('tracker').select('*').order('id',{ascending : false});
      if(error) return alert(error.message);
      const formatted = (data || []).map((items) => ({...items, num : items.amount, trm2 : items.product}));
    setArr(formatted);
      setMoney(formatted.reduce((acum, curl) => acum + Number(curl.num || 0),0));
      setLoading(false);
    }
    render()
  },[])
  
  const add = async() => {
    const trm = Number(input.trim()).toFixed(2);
    const trm2 = input2.trim();
    if(trm2 === "" || Number(input) <= 0 || input === ""){
      alert(`please type the value`)
      return;
    }
    const data = {id : Date.now(), num : trm,trm2}
    const update = [data, ...arr];
    setArr(update);
    const updated = money + Number(trm);
    setMoney(updated);
    // local(update)
    const {error} = await supabase.from('tracker').insert({id : data.id, amount : trm , product : trm2});
    setInput("")
    setInput2("")
  }

  const del = async(id) => {
    let items = arr.find((items) => items.id === id)
    const update = arr.filter((items) => items.id !== id);
    if(items){
      setMoney((prev) => prev - Number(items.num));
    }
    setArr(update);
    const {error} = await supabase.from('tracker').delete().eq('id', id);
    // local(update)
  }

  const edit = (curl) => {
    setEditId(curl.id);
    setText(curl.trm2);
    setNumbers(curl.num)
  }

const save = async(id) => {
  const cleanText = text.trim();
  const cleanNum = Number(numbers).toFixed(2);
  const update = arr.map((curl) => {
    if(curl.id === id){
      return {
        ...curl, num : cleanNum, trm2: cleanText
      }
    }
    return curl;
  })
  setMoney(update.reduce((acum, curl) => acum + Number(curl.num), 0));
  setArr(update);
  // local(update)
  setEditId(null);
 const {error} = await supabase.from('tracker').update({amount : cleanNum, product : cleanText}).eq('id', id)
}
  
  return (
    <>
      <p>{"$" + money.toFixed(2)}</p>
      <input
        type="Number"
        placeholder="type money..."
        value={input}
        onChange={(e) => {
          const v = e.target.value;
        setInput(v.length > 1 && v[0] === "0" ? v.slice(1):v)}}
        />
      <input
        type="text"
        placeholder="type product.."
        value={input2}
        onChange={(e) => setInput2(e.target.value)}
        />
      <button onClick={() => add()}>Add</button>
      {loading ? <h1>Loading...</h1> : arr.length === 0 && <h1>Empthy</h1>}
      <ul>
        {arr.map((curl) => (
        <div key={curl.id}>
      {editId === curl.id ? (<>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        ref={ref}
        />

        <input
        type="Number"
        value={numbers}
        onChange={(e) => setNumbers(e.target.value)}
        />
        
        <button onClick={() => save(curl.id)}>save</button>
      </>):(<>
      <li>{`$` + curl.num}</li>
      <li>{curl.trm2}</li>
        
      <button onClick={() => del(curl.id)}>del</button>
      <button onClick={() => edit(curl)}>edit</button>
      </>)
          }
        </div>
        ))}
      </ul>
    </>
  )
}




// ============================================================





// "use client"
// import {useState, useEffect, useRef} from "react";

// export default function Tracker(){
// const [input, setInput] = useState("");
// const [input2, setInput2] = useState("")
// const [arr, setArr] = useState([])
// const [money, setMoney] = useState(0)
// const [editId, setEditId] = useState(null) 
// const [text, setText] = useState("")
// const [numbers, setNumbers] = useState("")

//   const ref = useRef(null);
// useEffect(() => {
//   if(ref !== null){
//     ref.current?.focus();
//   } 
// },[editId])

//   // localStorage
//   const local = (data) => {
//     if(arr){ 
//     localStorage.setItem("data", JSON.stringify(data))
//     }
//   }

//   useEffect(() => {
//     const save = localStorage.getItem("data");
//     if(save){
//       let normal = JSON.parse(save) || [];
//       setArr(normal);
//       setMoney(normal.reduce((acum, curl) => acum + Number(curl.num), 0))
//     }
//   },[])
  
//   const add = () => {
//     const trm = Number(input.trim()).toFixed(2);
//     const trm2 = input2.trim();
//     if(trm2 === "" || Number(input) <= 0 || input === ""){
//       alert(`please type the value`)
//       return;
//     }
//     const data = {id : Date.now(), num : trm,trm2}
//     const update = [data, ...arr];
//     setArr(update);
//     const updated = money + Number(trm);
//     setMoney(updated);
//     local(update)
//     setInput("")
//     setInput2("")
//   }

//   const del = (id) => {
//     let items = arr.find((items) => items.id === id)
//     const update = arr.filter((items) => items.id !== id);
//     if(items){
//       setMoney((prev) => prev - Number(items.num));
//     }
//     setArr(update);
//     local(update)
//   }

//   const edit = (curl) => {
//     setEditId(curl.id);
//     setText(curl.trm2);
//     setNumbers(curl.num)
//   }

// const save = (id) => {
//   const update = arr.map((curl) => {
//     if(curl.id === id){
//       return {
//         ...curl, num : Number(numbers).toFixed(2), trm2: text.trim()
//       }
//     }
//     return curl;
//   })
//   setMoney(update.reduce((acum, curl) => acum + Number(curl.num), 0));
//   setArr(update);
//   local(update)
//   setEditId(null);
// }
  
//   return (
//     <>
//       <p>{"$" + money.toFixed(2)}</p>
//       <input
//         type="Number"
//         placeholder="type money..."
//         value={input}
//         onChange={(e) => {
//           const v = e.target.value;
//         setInput(v.length > 1 && v[0] === "0" ? v.slice(1):v)}}
//         />
//       <input
//         type="text"
//         placeholder="type product.."
//         value={input2}
//         onChange={(e) => setInput2(e.target.value)}
//         />
//       <button onClick={() => add()}>Add</button>
//       <ul>
//         {arr.map((curl) => (
//         <div key={curl.id}>
//       {editId === curl.id ? (<>
//       <input
//         type="text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         ref={ref}
//         />

//         <input
//         type="Number"
//         value={numbers}
//         onChange={(e) => setNumbers(e.target.value)}
//         />
        
//         <button onClick={() => save(curl.id)}>save</button>
//       </>):(<>
//       <li>{`$` + curl.num}</li>
//       <li>{curl.trm2}</li>
//       <button onClick={() => del(curl.id)}>del</button>
//       <button onClick={() => edit(curl)}>edit</button>
//       </>)
//           }
//         </div>
//         ))}
//       </ul>
//     </>
//   )
// }








