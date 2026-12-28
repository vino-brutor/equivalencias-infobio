import {Routes, Route} from 'react-router-dom'
import Home from '../views/Home' 

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/grade" element={<Home />} />
        </Routes>
    )
}

export default AppRoutes