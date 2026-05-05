import './App.css'
import FH from './FH'
import PFP from './PFP'
import ICONS from './Icons'
import NAV from './Nav'



function App() {

  return (
    <div className='profile-container'>
      <div className='first-name-div'>
        <FH></FH>
      </div>
      <div className='profile-pic-div'>
        <div className= "playwrite-de-sas-curly" id='pm-container'>
        </div>
        <PFP></PFP>
        <ICONS />
      </div>
      <NAV />
    </div>
  )
}

export default App
