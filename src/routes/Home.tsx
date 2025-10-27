import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";


export default function Home() {

    const { signout } = useAuth();
    const navigate = useNavigate();
    
    const handleLogout = () => {
        signout();
        navigate("/signin");
    }


  return (
    <div className="min-h-screen">
        <div className="h-16 flex justify-end items-center p-4 border-b-2 mb-4 bg-indigo-600">
        <button className="bg-red-700 py-2 px-14 rounded-md text-white font-bold" onClick={handleLogout}>Sair</button>
        </div>
      <h1 className="m-20 text-5xl text-center text-indigo-900 font-bold ">Welcome to the Home Page</h1>
    </div>
  );
}

