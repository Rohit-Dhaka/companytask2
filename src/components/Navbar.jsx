
import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, Search, Smile, AirVent, MessageCircle, Bell } from "lucide-react";
import { Feather } from "lucide-react";

const Navbar = () => {

    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const navRef = useRef();

    useEffect(() => {
        function handleClickOutside(e) {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setActiveDropdown(null);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const navItems = [
        {
            title: "CLASSES",
            path: "/classes",
            dropdown: [
                { name: "Class 1", path: "/classes/1" },
                { name: "Class 2", path: "/classes/2" },
                { name: "Class 3", path: "/classes/3" },
            ],
        },
        {
            title: "EBOOK",
            path: "/ebook",
            dropdown: [
                { name: "Science", path: "/ebook/science" },
                { name: "Math", path: "/ebook/math" },
            ],
        },
        {
            title: "INFORMATE",
            path: "/informate",
        },
        {
            title: "1WAYRESOURCES",
            path: "/resources",
            dropdown: [
                { name: "Videos", path: "/videos" },
                { name: "PDF", path: "/pdf" },
                { name: "Quiz", path: "/quiz" },
            ],
        },
        {
            title: "1WAYLESSONS",
            path: "/lessons",
            dropdown: [
                { name: "WAYLESSONS1", path: "/WAYLESSONS1" },
                { name: "WAYLESSONS2", path: "/WAYLESSONS2" },
                { name: "WAYLESSONS3", path: "/WAYLESSONS2" },
            ],
        },
        {
            title: "1WAYSTORY",
            path: "/story",
            dropdown: [
                { name: "Story1", path: "/Story1" },
                { name: "Story2", path: "/Story2" },
                { name: "Story3", path: "/Story3" },
            ],
        },
        {
            title: "1WAYTEACHER",
            path: "/teacher",
            dropdown: [
                { name: "WAYTEACHER1", path: "/WAYTEACHER1" },
                { name: "WAYTEACHER2", path: "/WAYTEACHER2" },
                { name: "WAYTEACHER3", path: "/WAYTEACHER3" },
            ],
        },
        {
            title: "AP",
            path: "/ap",
            dropdown: [

                { name: "AP", path: "/AP" },
                { name: "AP", path: "/AP" },
            ],
        },
        {
            title: "EXAMS",
            path: "/exam",
            dropdown: [
                { name: "EXAMS", path: "/EXAMS" },
                { name: "EXAMS", path: "/EXAMS" },

            ],
        },
    ];
    const socialMediaItems = [
        {
            bg: "bg-white",
            icon: <Search size={16} />,
            text: "text-black",
        },
        {
            bg: "bg-white",
            icon: <Bell size={16} />,
            text: "text-black",
        },
        {
            bg: "bg-white",
            icon: <MessageCircle size={16} />,
            text: "text-black",
        },
        {
            bg: "bg-blue-600",
            icon: <AirVent size={16} />,
            text: "text-white",
        },
        {
            bg: "bg-yellow-500",
            icon: <Smile size={16} />,
            text: "text-white",
        },
    ];
    return (
        <nav className="bg-blue-900  00 ">


 



            <header
                ref={navRef}
                className="bg-[#06105F] text-white shadow-md"
            >
                <div className="max-w-7xl mx-auto px-5 h-20 flex justify-between items-center">

                    <div className="flex gap-4">

                        <Link to='/' className="flex items-center gap-1">
                            <Feather size={24}/>
                            <div className="flex flex-col items-center ">
                                <span className="text-[20px] text-nowrap font-bold">ONE WAY</span>
                                <span className="text-[14px]">EDUCATION</span>
                            </div>
                        </Link>

                        <ul className="hidden lg:flex items-center gap-3">
                            {navItems.map((item, index) => (
                                <li
                                    key={index}
                                    className="relative group"
                                >
                                    <NavLink
                                        to={item.path}
                                        className="flex items-center gap-1 hover:text-yellow-300"
                                        onMouseEnter={() => setActiveDropdown(index)}
                                    >
                                        <h6 className="text-[14px]">{item.title}</h6>
                                        {item.dropdown && (
                                            <ChevronDown size={15} />
                                        )}
                                    </NavLink>
                                    {item.dropdown &&
                                        activeDropdown === index && (
                                            <div
                                                className="absolute top-9 left-0 bg-white rounded-lg shadow-lg w-52 py-2 z-50"
                                            >
                                                {item.dropdown.map((sub, i) => (
                                                    <NavLink
                                                        key={i}
                                                        to={sub.path}
                                                        className="block text-[14px] px-4 py-2 text-gray-700 hover:bg-blue-100"
                                                        onClick={() => setActiveDropdown(null)}
                                                    >
                                                        {sub.name}
                                                    </NavLink>
                                                ))}
                                            </div>
                                        )}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex gap-[6px]">
                        {socialMediaItems.map((item, i) => (
                            <div
                                key={i}
                                className={`${item.bg} w-8 h-8 rounded-full flex items-center justify-center cursor-pointer`}
                            >
                                <span className={item.text}>{item.icon}</span>
                            </div>
                        ))}
                    </div>

                    <div className="max-sm:hidden">
                        <select name="" id="">
                            <option value="">Test Two</option>
                        </select>
                    </div>


                    <button
                        className="lg:hidden"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}

                {mobileOpen && (
                    <div className="lg:hidden bg-[#08167a]">

                        {navItems.map((item, index) => (

                            <div key={index}>

                                <button
                                    onClick={() =>
                                        setActiveDropdown(
                                            activeDropdown === index ? null : index
                                        )
                                    }
                                    className="w-full flex justify-between px-5 py-4 border-b border-blue-700"
                                >
                                    {item.title}

                                    {item.dropdown && (
                                        <ChevronDown size={18} />
                                    )}
                                </button>

                                {activeDropdown === index &&
                                    item.dropdown && (
                                        <div className="bg-blue-900">

                                            {item.dropdown.map((sub, i) => (
                                                <NavLink
                                                    key={i}
                                                    to={sub.path}
                                                    className="block px-10 py-3 border-b border-blue-800"
                                                >
                                                    {sub.name}
                                                </NavLink>
                                            ))}

                                        </div>
                                    )}

                            </div>
                        ))}

                    </div>
                )}
            </header>



        </nav>
    )
}

export default Navbar 




