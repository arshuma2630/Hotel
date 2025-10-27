import {useState} from "react";
import {FaUser, FaHeart} from "react-icons/fa";
import logo from '../assets/logo2.png';
import {useAuth} from '../context/UserContext';
import {useNavigate} from 'react-router-dom';
import {toast} from 'react-toastify';

const Navbar = () => {
    const isSignIn=false;
  const [isDropDownOpen, setIsDropDownOpen]=useState(false);
  const [auth, setAuth]=useAuth();
  const navigate=useNavigate();

  const handleDropDownToggle=()=>{
    setIsDropDownOpen((prevState)=> !prevState);
  };

  const closeDropDown=()=>{
     setIsDropDownOpen(false);
  };

  const handleRedirect=()=>{
    if(auth.user?.role==="admin"){
     navigate('/admin/details');
    }   else {
      navigate('/user');
    }
  };

  const handleLogout=()=>{
  setAuth({
   ...auth,
   user: null,
   token: "",
  })
  localStorage.removeItem("auth");
  toast.success("Logged out Successfully");
  navigate("/");
  }

  return (
    <nav className='flex items-center justify-between p-4 bg-white'>
  
  <div className='flex items-center space-x-2'>
    <img sr={logo} alt="logo" className='ml-[7rem]'/>
  </div>

  <div className="hidden md:flex space-x-6">
    <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
    <a href="/" className="text-gray-600 hover:text-gray-900">Discover</a>
    <a href="/" className="text-gray-600 hover:text-gray-900">Activities</a>
    <a href="/" className="text-gray-600 hover:text-gray-900">Contact</a>
    <a href="/" className="text-gray-600 hover:text-gray-900">About</a>
    </div>

    <div className="flex items-center space-x-4 mr-[9rem] relative cursor-pointer">
        <FaUser size={20}  onClick={handleDropDownToggle}/>
       <FaHeart size={20} onClick={()=> navigate("/cart")}/> 

        {isDropDownOpen &&(
            <div className="absolute right-0 mt-36 w-48 bg-white border border-gray-200 rounded shadow-lg z-50"
            onMouseLeave={closeDropDown}>
                <ul>
                    <li onClick={handleRedirect} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                     Your Profile
                    </li>
                
                    {/* <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">

                <a href="/">Your Order</a>
                    </li> */}
                    {auth.user ? (
              <li onClick={handleLogout} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                     Sign out
                    </li>
                    ): (
                         <li onClick={()=> navigate('/login')} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                      Sign in
                    </li>
                    )}
                </ul>
                 </div>
        )}
    </div>
    </nav>
  )
}

export default Navbar;
