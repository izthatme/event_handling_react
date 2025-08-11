
import './App.css'

function App() {

  function handleClick(){
    alert("I am Clicked");
  }

  function onMouseOver(){
    alert("i am here");
  }

  function handleInputChange(e){
    // alert("kya likh rhe ho bhai hme bhi batao")
    console.log("value till now:", e.target.value);
  }
 

  return (
    <div>


      <form>
        <input type="text"  onChange={handleInputChange}/>
      </form>




      <p onMouseOver={onMouseOver}>
        I am para
      </p>
      <button onClick={handleClick}>
        Click me
      </button>
    </div>
  )
}

export default App
