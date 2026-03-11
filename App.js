import React , { useState , useEffect, useMemo} from "react"

const App = () =>{
  const [search , setSearch] = useState("")
  const [gender , setGender] = useState("")
  const [users, setusers] = useState([])
  const [page, setpage] = useState(1);
  const limit = 5;

  useEffect(()=>{
      fetch('https://dummyjson.com/users')
      .then((res)=>res.json())
      .then((data)=>setusers(data.users))
      .catch((error)=>console.log(error))
  },[])

  let filtered  = useMemo(()=>{
    return users
    .filter((item)=>`${item.firstName} ${item.lastName}`.toLowerCase().includes(search.toLowerCase()))
    .filter((item)=> gender ? item.gender === gender : true)
  },[search, gender, users])

  let paginated = useMemo(()=>{
      let start = (page - 1 ) * limit;
      return filtered.slice(start, start + limit)
  },[page, filtered])


  return (
    <>
      <div className="container" style={{display:"flex",gap: "20px"}}>
        <div className="inputBox" >
            <input  type="text" placeholder="Enter Search text" value={search}
                onChange={(e)=>setSearch(e.target.value)} style={{padding:"10px"}}/>
        </div>
        <div className="FilterBOx">
          <select name="" id="" onChange={(e)=>setGender(e.target.value)} style={{padding:"10px"}}>
              <option value="">Select Filter</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
          </select>
        </div>
      </div>
      <div className="tableBox">
        <table>
          <thead>
            <tr>
              <th>Sr.No</th>
              <th>FirstName</th>
              <th>LastName</th>
              <th>Gender</th>
            </tr>
          </thead>
          <tbody>
            {
              paginated.length > 0 ? (
                  paginated.map((item, index)=>(
                    <tr key={index}>
                      <td>{(page - 1 ) * limit + index + 1}</td>
                      <td>{item.firstName}</td>
                      <td>{item.lasrName}</td>
                      <td>{item.gender}</td>
                    </tr>
                  ))
              ):(
                  <tr colspan="4"> No users found</tr>
              )
            }
          </tbody>
        </table>
        <div className="pagination">
            <button className="previousPage" onClick={()=>setpage(page - 1)}>Previous</button>
            <button className="NextPage" onClick={()=>setpage(page + 1)}>Next</button>
        </div>
      </div>
    </>
  )
}

export default App;
