import Button from "./component/Button"
import withhoc from "./component/withhoc"
 
 const Newcomponente= withhoc(Button)
const App = () => {
 
  const handleclick =()=>{
     alert("normal button")
  }
  return (
   <>
    <div>
      <Button value={handleclick}/>
     <Newcomponente/>
    </div></>
  )
}

export default App
