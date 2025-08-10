
import SideBar from "../SideBar";
import Mainpage from "../Mainpage";
import Nav from "../Nav";

const MainDashLayout = () => {
  return (
    <div className="grid col-1 md:grid-cols-[220px_1fr]  gap-8 bg-stone-100 min-h-screen w-full py-4 px-4 relative">

      {/*
       <div class="absolute top-0 left-0 w-[400px] h-[400px] bg-green-300 rounded-full blur-[150px] opacity-50"></div>
  <div class="absolute bottom-0 right-0 w-[400px] h-[400px] bg-green-500 rounded-full blur-[150px] opacity-50"></div>
  */}
       
        <SideBar/>
        <Mainpage/>
        

    </div>
  )
}

export default MainDashLayout