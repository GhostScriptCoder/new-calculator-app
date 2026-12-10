// "use client"
// import {useState, useEffect} from "react";
// import styles from "./manager.module.css";

// export default function Manager(){
//   const [userName, setUserName] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userEmailName, setUserEmailName] = useState([]);
//   const [selectType, setSelectType] = useState("All");
//   const [searchText, setSearchText] = useState("");
//   const [isTrue, setIsTrue] = useState(false);
//   const [activeEdit, setActiveEdit] = useState(null);


//   useEffect(() => {
//   const dataItem = localStorage.getItem("dataSave");
//   if(dataItem){
//     const parse = JSON.parse(dataItem);
//     if(Array.isArray(parse)){
//     setUserEmailName(parse);
//     }
//   }
//   },[])


//   const autoSave = (value) => {
//     localStorage.setItem("dataSave", JSON.stringify(value));
//   }
  
//   const Submit = (e) => {
//     e.preventDefault();
//     const cleanName = userName.trim();
//     const cleanEmail = userEmail.trim();
//     if(userEmail === "" || userName === ""){
//       alert("bhai kuchh likho");
//       return;
//     }
//     const data = {id : Date.now(), name : cleanName, email : cleanEmail};
//     const updateList = [...userEmailName, data]
//     // setUserEmailName((prev) => [...prev, data]);
//     setUserEmailName(updateList);
//     autoSave(updateList)
//     setUserEmail("");
//     setUserName("")
//   }

//   const Delete = (id) => {
//     // setUserEmailName((prev) => prev.filter((items) => items.id !== id));
//     const updateList = userEmailName.filter((items) => items.id !== id);
//     setUserEmailName(updateList);
//     autoSave(updateList);
//   }



//   const changeText = (id, key, val) => {
//   setUserEmailName((prev) =>
//     prev.map((row) => (row.id === id ? { ...row, [key]: val } : row)) // sirf us row ki wahi key (name/email) badlo
//   );
// };

  
  
//   return(
//     <>
//       <h2>Contact Manager</h2>
//       <form onSubmit={Submit}>
//         <input
//           type="text"
//           placeholder="type name..."
//           value={userName}
//           onChange={(e) => setUserName(e.target.value)}
//           />
//         <input
//           type="email"
//           placeholder="type email id..."
//           value={userEmail}
//           onChange={(e) => setUserEmail(e.target.value)}
//           />
//         <button type="Submit">Submit</button>
//       </form> 

//       <select value={selectType} onChange={(e) => setSelectType(e.target.value)}>
//         <option value="All">All</option>
//         <option value="Name">Name</option>
//         <option value="Email">Email</option>
//       </select>

//       <input
//         type="search"
//         placeholder="search..."
//         value={searchText}
//         onChange={(e) => setSearchText(e.target.value)}
//         />

//       {!isTrue ? <button onClick={() => setIsTrue(true)}>Edit</button> : <button onClick={() => setIsTrue(false)}>Save</button>}
      
//       <table className={styles.table}>
//         <thead>
//           <tr>
//             <th className={styles.th}>No.</th>
//             {(selectType === "All" || selectType === "Name") && <th className={styles.th}>Name</th>}
//             {(selectType === "All" || selectType === "Email") && <th className={styles.th}>Email</th>}
//           </tr>
//         </thead>
//         <tbody>
//             {userEmailName?.filter((items) => {
//              const Text = searchText.trim().toLowerCase();
//              if(!Text) return true;
//              if(selectType === "Name"){
//                return items.name.toLowerCase().includes(Text);
//              }

//             if(selectType === "Email"){
//                return items.email.toLowerCase().includes(Text);
//              }

//               return(
//                 items.name.toLowerCase().includes(Text) || items.email.toLowerCase().includes(Text)
//               )
//             }).map((items, index) => 
//           <tr key={items.id}>
//             <td className={styles.td}>{index + 1}</td>
//             {(selectType === "All" || selectType === "Name") &&  (<td className={styles.td} onClick={() => isTrue && setActiveEdit({id : items.id, field : "name"})}>
//             {isTrue && activeEdit?.id === items.id && activeEdit?.field === "name" ? 
//               (
//                 <input
//                   type="text"
//                   value={items.name}
//                   autoFocus
//                   onChange={(e) => changeText(items.id, "name", e.target.value)}
//                   onBlur={() => setActiveEdit(null)}
//                   />
//               ):(
//                 items.name
//               )
//             }
//             </td>)}
            
//             {(selectType === "All" || selectType === "Email") && (<td className={styles.td} onClick={() => isTrue && setActiveEdit({id : items.id, field : "email"})}>
//               {isTrue && activeEdit?.id === items.id && activeEdit?.field === "email" ? 
//                 (
//                   <input
//                   type="text"
//                   value={items.email}
//                   autoFocus
//                   onChange={(e) => changeText(items.id, "email", e.target.value)}
//                   onBlur={() => setActiveEdit(null)}
//                   />
//                 ):(
//                   items.email
//                 )
//               }
//             </td>)}
//             <td>
//            {isTrue && <button onClick={() => Delete(items.id)}>Delete</button>}
//             </td>
//           </tr>
//             )}
//         </tbody>
//       </table>
//       {/*userEmailName?.map((items) => <h1 key={items.id}>{items.id}</h1>)*/}
//     </>
//   )
// }





// =================================================





"use client"
import {useState, useEffect} from "react";
import styles from "./manager.module.css";
import supabase from "../../supabase";

export default function Manager(){
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userEmailName, setUserEmailName] = useState([]);
  const [selectType, setSelectType] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [isTrue, setIsTrue] = useState(false);
  const [activeEdit, setActiveEdit] = useState(null);


  useEffect(() => {
  const Database = async() => {
  const {data, error} = await supabase.from('manager').select('*');
  if(data){
    setUserEmailName(data);
    }
  }
    Database()
  },[])


  const autoSave = (value) => {
    localStorage.setItem("dataSave", JSON.stringify(value));
  }
  
  const Submit = async(e) => {
    e.preventDefault();
    const cleanName = userName.trim();
    const cleanEmail = userEmail.trim();
    if(userEmail === "" || userName === ""){
      alert("bhai kuchh likho");
      return;
    }
    const data = {id : Date.now(), name : cleanName, email : cleanEmail};
    const updateList = [...userEmailName, data]
    // setUserEmailName((prev) => [...prev, data]);
    setUserEmailName(updateList);
    // autoSave(updateList)
    await supabase.from('manager').insert([data])
    setUserEmail("");
    setUserName("")
  }

  const Delete = async(id) => {
    // setUserEmailName((prev) => prev.filter((items) => items.id !== id));
    const updateList = userEmailName.filter((items) => items.id !== id);
    setUserEmailName(updateList);
    // autoSave(updateList);
    await supabase.from('manager').delete().eq('id', id);
  }



  const changeText = async(id, key, val) => {
  // setUserEmailName((prev) =>
    // prev.map((row) => (row.id === id ? { ...row, [key]: val } : row)) // sirf us row ki wahi key (name/email) badlo
    const update = userEmailName.map((curl) => curl.id === id ? {...curl, [key] : val} : curl) // sirf us row ki wahi key (name/email) badlo
    setUserEmailName(update)
    await supabase.from('manager').update({[key] : val}).eq('id', id)
};

  
  
  return(
    <>
      <h2>Contact Manager</h2>
      <form onSubmit={Submit}>
        <input
          type="text"
          placeholder="type name..."
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          />
        <input
          type="email"
          placeholder="type email id..."
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          />
        <button type="Submit">Submit</button>
      </form> 

      <select value={selectType} onChange={(e) => setSelectType(e.target.value)}>
        <option value="All">All</option>
        <option value="Name">Name</option>
        <option value="Email">Email</option>
      </select>

      <input
        type="search"
        placeholder="search..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        />

      {!isTrue ? <button onClick={() => setIsTrue(true)}>Edit</button> : <button onClick={() => setIsTrue(false)}>Save</button>}
      
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>No.</th>
            {(selectType === "All" || selectType === "Name") && <th className={styles.th}>Name</th>}
            {(selectType === "All" || selectType === "Email") && <th className={styles.th}>Email</th>}
          </tr>
        </thead>
        <tbody>
            {userEmailName?.filter((items) => {
             const Text = searchText.trim().toLowerCase();
             if(!Text) return true;
             if(selectType === "Name"){
               return items.name.toLowerCase().includes(Text);
             }

            if(selectType === "Email"){
               return items.email.toLowerCase().includes(Text);
             }

              return(
                items.name.toLowerCase().includes(Text) || items.email.toLowerCase().includes(Text)
              )
            }).map((items, index) => 
          <tr key={items.id}>
            <td className={styles.td}>{index + 1}</td>
            {(selectType === "All" || selectType === "Name") &&  (<td className={styles.td} onClick={() => isTrue && setActiveEdit({id : items.id, field : "name"})}>
            {isTrue && activeEdit?.id === items.id && activeEdit?.field === "name" ? 
              (
                <input
                  type="text"
                  value={items.name}
                  autoFocus
                  onChange={(e) => changeText(items.id, "name", e.target.value)}
                  onBlur={() => setActiveEdit(null)}
                  />
              ):(
                items.name
              )
            }
            </td>)}
            
            {(selectType === "All" || selectType === "Email") && (<td className={styles.td} onClick={() => isTrue && setActiveEdit({id : items.id, field : "email"})}>
              {isTrue && activeEdit?.id === items.id && activeEdit?.field === "email" ? 
                (
                  <input
                  type="text"
                  value={items.email}
                  autoFocus
                  onChange={(e) => changeText(items.id, "email", e.target.value)}
                  onBlur={() => setActiveEdit(null)}
                  />
                ):(
                  items.email
                )
              }
            </td>)}
            <td>
           {isTrue && <button onClick={() => Delete(items.id)}>Delete</button>}
            </td>
          </tr>
            )}
        </tbody>
      </table>
      {/*userEmailName?.map((items) => <h1 key={items.id}>{items.id}</h1>)*/}
    </>
  )
}







