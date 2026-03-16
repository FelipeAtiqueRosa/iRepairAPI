import { BrowserRouter } from "react-router-dom"
import { Routes } from "react-router-dom"
import { Route } from "react-router-dom"
import { Layout } from "./components/Layout"
import { Dashboard } from "./pages/Dashboard"
import { Clients } from "./pages/Clients"
import { ServiceOrders } from "./pages/ServiceOrders"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard/>} />
          <Route path="clients" element={<Clients />} />
          <Route path="service-orders" element={<ServiceOrders/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
