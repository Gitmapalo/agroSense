import { sideBarLinks } from "../constants/constants"

const SideBar = () => {
  return (
    <aside className="backdrop-blur-md bg-white/80 border border-white/20 shadow-lg rounded-sm md:stick md:bottom-4  py-4 px-2 ">
        <div>
            <img src=''alt="" />
            <h2 className="">AgroSense</h2>
        </div>
          <ul className="mt-7">
            {
              sideBarLinks.map((link) =>(
                <li key={link.name} className="  transition-all duration-300 ease-in-out"><a className='hover:bg-slate-100 px-4 py-4 rounded-md flex items-center gap-2 font-light text-slate-700' href={link.path}><span className={link.icon}>{link.name}</span>{link.name}</a></li>
              ))
            }

          </ul>


    </aside>
  )
}

export default SideBar