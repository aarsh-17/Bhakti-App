import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";

export default function PlaylistDetail() {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const navigate = useNavigate();
  

  useEffect(() => {
    const fetchPlaylist = async () => {
      const res = await API.get(`/playlists`);
      console.log(res.data[0]);
      
      
      setPlaylist(res.data[0]);
    };
    fetchPlaylist();
  }, [id]);

  if (!playlist) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      Loading...
    </div>
  );
}

return (
  <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100">
    <Navbar />

    <div className="p-6">
      <h1 className="text-2xl font-bold text-orange-600 mb-4">
        {playlist.name}
      </h1>

      <div className="space-y-3">
        {playlist?.bhajans?.length > 0 ? (
          playlist.bhajans.map((song) => (
            <div
              key={song._id}
              onClick={() => navigate(`/player/${song._id}`)}
              className="flex items-center justify-between bg-white p-4 rounded-xl shadow hover:bg-orange-50 cursor-pointer"
            >
              <div>
                <h3 className="font-semibold">{song.title}</h3>
                <p className="text-sm text-gray-500">{song.artist}</p>
              </div>

              <span className="text-orange-500">▶</span>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No songs in this playlist</p>
        )}
      </div>
    </div>
  </div>
);
}