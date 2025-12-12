import Tour from "./Component/Tour";
import Data from "./Component/Data"
import { useState } from "react";
function App(){

  const[tours,setTours]=useState(Data)

  function removeTour(id){
    const newTours=tours.filter(tour => tour.id!==id)
          setTours(newTours)
  }

  if(tours.length===0){
    return(
      <div className="refresh">
        <h2>No Tours Left</h2>
        <button className="btn-white" onClick={()=>setTours(Data)}>
          Refresh
        </button>
      </div>
    )
  }
  return (
       <div className="App">
       
        <Tour tours={tours} removeTour={removeTour}></Tour>
       </div>

  )
}
export default App;