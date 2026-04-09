import { useNavigate } from "react-router-dom"; 

export default function SongCard({ song }) { 
  const navigate = useNavigate(); 
  return ( 
  <div 
  onClick={() => navigate(`/player/${song._id}`)} 
  className="bg-white rounded-2xl shadow-md p-4 cursor-pointer hover:scale-105 transition duration-300 border border-saffron/20" > 
  <div className="h-32 bg-gradient-to-br from-saffron to-yellow-300 rounded-xl mb-3 flex items-center justify-center text-white text-3xl"> 
    🎶 
    </div>
     <h3 className="font-semibold text-lg">{song.title}</h3> 
    <p className="text-sm opacity-70">{song.artist}</p> 
    </div> ); 
    }