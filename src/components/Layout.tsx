import NavBar from './navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import { Toaster } from "@/components/ui/sonner";

const Layout = () => {
  return (
    <div>
        <NavBar />
          <div className='min-h-[calc(100vh-96px-56px)]'>
            <Outlet/>
          </div>
          <Toaster position='bottom-right'/>
        <Footer/>
    </div>
  )
}

export default Layout