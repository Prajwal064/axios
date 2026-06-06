import React,{useState} from 'react'
import axios from 'axios'

const 
 App= () => {
  const [allData, setAllData] = useState([])
  async function getData(){
   const response =  await axios.get("https://picsum.photos/v2/list?page=2&limit=100")
    setAllData(response.data)   
  }
  return (
    <div>
      <button onClick={getData}>Get Data</button>
      {allData.map(function(elem,idx){
        console.log(elem)
        return <h1 key={idx}>{elem.author}{idx+1}</h1>
      })}
      
    </div>
  )
}

export default App
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Prajwal064/axios.git
git push -u origin main