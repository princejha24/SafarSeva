import Card from "./Card";

function  Tour({tours,removeTour}){
return(
  <div className="container">
    <div className="header">
      <img  className="logo" src="Safar.png" alt="" />
      <h2 className="title">Plan With Love</h2>
    </div>
    <div className="cards">
      {
        tours.map( (tour)=>{// print the 7 tour it will function like array it will print all the 7 cards
          return <Card key={tour.id} {...tour} removeTour={removeTour}></Card>
        })
      }
    </div>
    </div>
)
}
export default Tour;