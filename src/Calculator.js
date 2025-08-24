import './Calculator.css'
import Buttons from './Buttons';

function Calculator() {
  return (
    <>
    <div className='Main'>
      <h1>Calculator</h1>
      <div className="container">
      <div className="inner-container">
        <div className='screen'>
           
        </div>
        <div className='buts'>
            <Buttons/>
            
        </div>
        
      </div>
    </div>
    </div>
    
    </>
  );
}

export default Calculator;
