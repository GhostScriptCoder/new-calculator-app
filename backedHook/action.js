// function==========================

// "use server"

// export async function Backend(likes){
//   if(likes < 15){
//     return {succes : true, value : likes + 1}
//   }else{
//     return {succes : false, error : "limit cross"}
//   }
// }



// useActionState===========================


// "use server"
// export async function addTodo(prevState, formAction){
//   const cleanText = formAction.get("text")?.toString().trim();
//   if(!cleanText){
//   return {items : prevState.items, error : "kuchh to likho"}
//   } 
//   return {
//     items : [...prevState.items, {id : Date.now(), value : cleanText}],
//     error : null
//     }
// }


// useTransition=====================================


// "use server"

// export async function addRow(text) {
//   const clean = text?.trim();
//   if (!clean) return { error: "Kuch likho" };

//   return { data: { id: Date.now(), name: clean } };
// }
