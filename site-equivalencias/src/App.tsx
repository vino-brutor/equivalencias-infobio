import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes'
import './styles/global.css'
import Header from './components/Header/Header.tsx'


function App() {
  return (
    <BrowserRouter>
      <Header />   
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
