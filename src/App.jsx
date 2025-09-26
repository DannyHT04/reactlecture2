import './App.css'
import { CardComponent } from './components/CardComponent'
import { ButtonComponent } from './components/ButtonComponent'
import { NavBar } from '@/components/NavBar'

function App() {
  let x = 'Danny';
  let y = "Tran";
  let z = "H";
  return (
    <>
      <NavBar/>
      <CardComponent firstName={x} middleName={z} lastName={y} />
      <CardComponent firstName="Chris" />
      <CardComponent firstName="Alex"/>
    </>
  )
}

export default App
