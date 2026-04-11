import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";

export default function Playlists() {
  const [playlists, setPlaylists] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlaylists = async () => {
      const res = await API.get("/playlists");
      setPlaylists(res.data);
    };
    fetchPlaylists();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100">
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-orange-600">
          Your Playlists
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {playlists.map((pl) => (
            <div
              key={pl._id}
              onClick={() => navigate(`/playlists/${pl._id}`)}
              className="bg-white rounded-2xl p-4 shadow-md cursor-pointer hover:scale-105 transition"
            >
              <div className="h-24 bg-gradient-to-br from-orange-400 to-yellow-300 rounded-xl flex items-center justify-center text-3xl text-white">
                🎵
              </div>

              <h3 className="mt-3 font-semibold">{pl.name}</h3>
              <p className="text-sm text-gray-500">
                {pl.bhajans?.length || 0} songs
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}