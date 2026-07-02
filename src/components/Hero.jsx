import {
    Book,
    Database,
    Home,
    Plus,
    Video,
    CheckCircle,
    CalendarX,
    GraduationCap,
    FileText,
    Cat,
    Calendar,
    Quote,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import Mapimg from '../assets/mapimg.png'
import Higlihgtimg from '../assets/highlight.png'

const Hero = () => {
    const tabs = [
        { icon: <Home size={18} />, tabname: "HOME", path: "/", },
        { icon: <Book size={18} />, tabname: "GRADEBOOK", path: "/gradebook", },
        { icon: <Plus size={18} />, tabname: "CREATE CLASS", path: "/createclass", },
        { icon: <Database size={18} />, tabname: "CLASS DATA", path: "/classdata", },
        { icon: <Video size={18} />, tabname: "HOW TO VIDEOS", path: "/howtovideo", },
    ];

    const dashboardCards = [
        {
            id: 1,
            title: "Completed Activities",
            count: 119,
            percent: 15,
            icon: CheckCircle,
            color: "#22C55E",
        },
        {
            id: 2,
            title: "Past Due Activities",
            count: 682,
            percent: 85,
            icon: CalendarX,
            color: "#EC4899",
        },
        {
            id: 3,
            title: "Exam Completed",
            count: 5,
            percent: 8,
            icon: GraduationCap,
            color: "#8B5CF6",
        },
        {
            id: 4,
            title: "Exam Past Due",
            count: 55,
            percent: 92,
            icon: CalendarX,
            color: "#D946EF",
        },
        {
            id: 5,
            title: "Unit Exam Completed",
            count: 2,
            percent: 17,
            icon: FileText,
            color: "#22C55E",
        },
        {
            id: 6,
            title: "Unit Exam Past Due",
            count: 10,
            percent: 83,
            icon: CalendarX,
            color: "#F97316",
        },
    ];

    return (
        <section className="bg-gray-100 py-5">
            <div className="max-w-7xl mx-auto px-4">

                {/* Top Section */}
                <div className="flex flex-col xl:flex-row gap-4 justify-between">



                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {tabs.map((tab, i) => (
                            <NavLink
                                key={i}
                                to={tab.path}
                                className={({ isActive }) =>
                                    `flex-shrink-0 flex items-center gap-2 rounded-lg shadow px-4 py-3 transition-all duration-300 ${isActive
                                        ? "bg-blue-700 text-white"
                                        : "bg-white text-blue-700 hover:bg-blue-50"
                                    }`
                                }
                            >
                                <span>{tab.icon}</span>
                                <span className="font-semibold whitespace-nowrap">
                                    {tab.tabname}
                                </span>
                            </NavLink>
                        ))}
                    </div>

                    {/* Select */}
                    <div className="w-full xl:w-98">
                        <select className="w-full rounded-lg border bg-white px-4 py-3 shadow text-blue-700 font-semibold">
                            <option>SPANISH CONVERSATION CLASS -1 (NEWCLASS12)</option>
                            <option>SPANISH CONVERSATION CLASS -2</option>
                            <option>SPANISH CONVERSATION CLASS -3</option>
                        </select>
                    </div>
                </div>

                {/* Dashboard Cards */}


                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-7 gap-5">

                    <div className="bg-white  shadow p-5 flex flex-col justify-between  items-center bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-600 rounded-xl  text-white">
                        <div className="flex flex-col items-center">
                            <h5 className="font-bold">Student Count</h5>
                            <h6 className="text-white text-[36px] font-bold">3</h6>
                        </div>

                        <Cat size={116} />
                    </div>
                    {dashboardCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.id}
                                className="bg-white rounded-xl shadow p-4 flex flex-col justify-between"
                            >
                                <div className="flex items-center justify-start gap-3">
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center"
                                        style={{
                                            backgroundColor: `${card.color}20`,
                                        }}
                                    >
                                        <Icon size={22} color={card.color} />
                                    </div>

                                    <h3 className="text-sm font-semibold text-gray-700 leading-5">
                                        {card.title}
                                    </h3>
                                </div>

                                <h2 className="text-3xl font-bold text-center mt-6">
                                    {card.count}
                                </h2>

                                <div className="flex justify-center mt-6">
                                    <div
                                        className="w-20 h-20 rounded-full border-[6px] flex items-center justify-center"
                                        style={{
                                            borderColor: `${card.color}40`,
                                        }}
                                    >
                                        <span
                                            className="font-bold text-lg"
                                            style={{ color: card.color }}
                                        >
                                            {card.percent}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex flex-wrap flex-row  -mx-3 pt-6">


                     <div className="lg:w-7/12 w-full px-3 ">
                      <div className="bg-white  rounded-2xl shadow-md p-6   h-full">
                        <div className="flex justify-between">
                            <h2 className="font-bold text-[22px]">Class Activity Overview</h2>
                            <select name="" id="" className="font-semibold text-[18px]">
                                <option value="" >All Activites</option>
                            </select>
                        </div>
                        <img src={Higlihgtimg} alt="" />
                      </div>
                     </div>


<div className="lg:w-5/12 w-full px-3 h-full lg:pt-0 pt-3">
    
                         <div className="bg-white flex flex-col items-center rounded-2xl shadow-md p-6 relative overflow-hidden h-full">
    
    <Quote size={40} className="text-violet-600 text-center" />
    
          <h2 className="text-center font-bold text-lg">
            “Escribe lo que no debe ser olvidado”
          </h2>
    
          <p className="text-center text-purple-600 font-bold text-sm mt-1">
            - Isabel Allende
          </p>
    
          <div className="flex  justify-center mt-4">
            <span className="bg-violet-100 text-violet-700  font-semibold px-4 py-2 rounded-full text-sm flex items-center gap-2">
              <Calendar/> <span >May, 27th 2026</span>
            </span>
          </div>
    
          <img
            src={Mapimg}
            className="w-full "
            alt=""
          />
    
     
        </div>
</div>


                </div>

            </div>
        </section>
    );
};

export default Hero;










