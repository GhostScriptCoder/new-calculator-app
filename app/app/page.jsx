"use client"
import supabase from "../../supabase"
import {useState, useEffect} from "react"
import {useRouter} from "next/navigation"
export default function Home(){
  const [text, setText] = useState("")
  const [arr, setArr] = useState([])
  const router = useRouter();


  
  useEffect(() => {
    const fun = async() => {
    const {data} = await supabase.from('todo').select('*')
    if(data) setArr(data)
    }
    fun()
    
    supabase.auth.getSession().then(({data}) => {
      const currentUser = data?.session?.user || null
      if(!currentUser) router.replace("/auth");
    });

    const {data : listener} = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user || null
      if(!currentUser){
        router.replace("/auth");
      }
    })
    
  },[])

  
  const Logout = async() => {
    await supabase.auth.signOut();
    // setApp(null)
  }

  const Add = async() => {
    const TrmText = text.trim();

    const {data : {session} } = await supabase.auth.getSession();
  const userId = session?.user?.id
  if(!userId) return
    const data = {id : Date.now(), name : TrmText, user_id : userId};

    
    setArr((prev) => [...prev, data])
    const {error} = await supabase.from('todo').insert(data).select();
    if(error) alert(error.message)
    else alert("data bhej diya")
  } 
  
  return(
    <>
      <h1>welcome world!</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        palceholder="typing..."
        />
      <button onClick={() => Add()}>Add</button>
      {arr?.map((items, index) => (
      <p key={index}>{items.name}</p>
      ))}
      <button onClick={Logout}>logout</button>
    </>
  )
}


