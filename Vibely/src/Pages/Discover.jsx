import { useState } from "react";
import { dummyConnectionsData } from "../assets/assets";
import { Search } from "lucide-react";
import UserCard from "../Components/UserCard";

const Discover=() => {

  const [input , setInput] = useState(``)
  const [Users , setUsers] = useState(dummyConnectionsData)
  const [loading ,setLoading] = useState(false)
const handleSearch = async (e) => {
  if(e.key === 'Enter'){
    setUsers([])
    setLoading(true)
    setTimeout(()=>{
      setUsers(dummyConnectionsData)
setLoading(false)
    },1000)
  }
}
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
   <div className="max-w-6xl mx-auto p-6">
{/* title */}
<div className="mb-8">
          <h1 className="text=3xl font-bold text-slate-900 mb-2">Discover people</h1>
          <p className="text-slate-600">Connect with amazing people and grow your network</p>
        </div>

{/* search */}

<div className="mb-8 shadow-md rounded-md border borde-slate-200/60 bg-white/80">
<div className="p-6">
  <div className="relative">
<Search className="absolute left-3 top-1/2 transform -translate-y-1/2
text-slate-400 w-5 h-5"/>
<input type="text" placeholder="search people by name , username , bio,
border-gray-300 rounded-md max-sm:text-sm" onClick={(e)=>setInput(e.target
  .value)} value={input} onKeyUp={handleSearch}/>

  </div>
</div>
</div>
<div className="flex flex-wrap gap-6">
  { Users.map((user)=>(
    <UserCard user={user} key={user._id}/>
  ))}
</div>
{
  loading && (<loading height='60vh'/>)
}
   </div>
    </div>
  )
}
export default Discover ;