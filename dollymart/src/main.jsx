import {BrowserRouter} from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import App from './App'
import { StrictMode } from 'react'
import { Cartprovider } from './assets/store/context/usecontext'

createRoot(document.getElementById('root')).render(
     <StrictMode>
       <BrowserRouter>
         <Cartprovider>
           <App/>
         </Cartprovider>
       </BrowserRouter>
     </StrictMode>
)