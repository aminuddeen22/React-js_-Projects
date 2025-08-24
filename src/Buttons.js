import './Calculator.css'
import { useState } from 'react';




function Buttons(){
    
 const [data, setData] = useState("");

    const getValue=(event)=>{
            console.log(event.target.value);
             setData(  data.concat(event.target.value)  )
    }

    const Equal=()=>{
        setData(eval(data).toString())
    }
    const Clean=()=>{
        setData("")
    }
   

   
    
    return(
        <>
            
        
       
        <div className='screenContainer'>
            {/* <div className='screen'> */}
                <input type='text'placeholder='0 ' value={data} className='screen'></input>

            <div className='butContainer'>
            <button onClick={getValue} value="(">(</button>
            <button onClick={getValue} value=")"> )</button>
            <button onClick={Clean}  style={{ fontSize: "15px"}}> C</button>
            <button onClick={getValue} value="Back"> Back </button>

            <button onClick={getValue} value="9"> 9</button>
            <button onClick={getValue} value="8"> 8</button>
            <button onClick={getValue} value="7">7 </button>
            <button onClick={getValue} value="/" style={{ fontSize: "15px"}}>/ </button>

            <button onClick={getValue} value="6">6 </button>
            <button onClick={getValue} value="5">5</button>
            <button onClick={getValue} value="4">4 </button>
            <button onClick={getValue} value="-" style={{ fontSize: "15px"}}>- </button>

            <button onClick={getValue} value="3"> 3</button>
            <button onClick={getValue} value="2"> 2</button>
            <button onClick={getValue} value="1">1</button>
            <button onClick={getValue} value="+" style={{ fontSize: "15px"}}> +</button>

            <button onClick={getValue} value="00">00</button>
            <button onClick={getValue} value="0"> 0</button>
            <button onClick={getValue} value="." style={{ fontSize: "15px" }}>.</button>
            <button onClick={Equal} > =</button>
        </div>
        </div>
        </>
    )
}

export default Buttons;