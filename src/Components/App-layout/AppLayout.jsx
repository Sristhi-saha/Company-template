import { Outlet } from "react-router-dom"
import { Footer} from '../Ui/Footer'
import { ScrollTopButton } from "../../Pages/scrollTop"

export const AppLayout = () =>{
    return(
        <>
        <Outlet />
        <ScrollTopButton />
        <Footer />
        </>
    )
}