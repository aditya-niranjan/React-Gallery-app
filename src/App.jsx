import { useEffect, useState } from "react"
import GalleryPh from "./components/GalleryPh"
import { Navbar } from "./components/Navbar"
import axios from "axios"


function App() {

  const [data, setData] = useState([])
  const [index, setindex] = useState(1)

  // Optional if you want the images should load onecs User come on page 

  useEffect(() => {
    // console.log(index)
    getdata()
  },[index])
  


  const getdata = async ()=>{
    const userdata = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=5`);
    setData(userdata.data)
    // console.log(data);
    
  }
  const prev = ()=>{
    if(index>1){
      setindex(index-1)
    }
  }
  const next = ()=>{
    setindex(index+1)
  }

  const Remove = ()=>{
    setData([])
  }

  return (
    <>
    <Navbar />
    <GalleryPh Remove={Remove}  data={data} getdata={getdata} prev={prev} next={next}  index={index}/>
    </>
  )
}

export default App
