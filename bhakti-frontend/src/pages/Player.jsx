import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/api";

export default function Player() {
  const { id } = useParams();
  const [song, setSong] = useState(null);
  const [playlists, setPlaylists] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");

  useEffect(() => {
  const fetchSong = async () => {
    const res = await API.get(`/bhajans/${id}`);
    setSong(res.data);
  };

  fetchSong();
  fetchPlaylists();
}, [id]);
  const fetchPlaylists = async () => {
    try {
      const res = await API.get("/playlists");
      setPlaylists(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addToPlaylist = async (playlistId) => {
    try {
      await API.post(`/playlists/${playlistId}/add`, {
        bhajanId: id
      });
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Create playlist + optionally add song immediately
  const createPlaylist = async () => {
    if (!newPlaylistName.trim()) return;

    try {
      const res = await API.post("/playlists", {
        name: newPlaylistName
      });

      const newPlaylist = res.data;

      // add current song automatically
      await API.post(`/playlists/${newPlaylist._id}/add`, {
        bhajanId: id
      });

      setPlaylists([...playlists, newPlaylist]);
      setNewPlaylistName("");
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-100">
      <Navbar />

      <div className="flex flex-col items-center justify-center flex-grow">
        <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-3xl p-8 w-[90%] md:w-[400px] text-center border border-orange-100">
          
          <div className="text-6xl mb-4 text-orange-500">🕉</div>

          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Now Playing
          </h2>

          <div className="bg-gray-100 rounded-full px-4 py-3 shadow-inner">
              {song && (
                <audio controls autoPlay className="w-full">
                  <source src={song.audioUrl} type="audio/mpeg" />
                </audio>
              )}
          </div>

          <h2 className="text-xl font-bold mb-2 text-gray-800">
            {song?.title || "Now Playing"}
          </h2>

          <p className="text-sm text-gray-500">
            {song?.artist}
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition"
          >
            ➕ Add to Playlist
          </button>

          <p className="mt-4 text-sm text-gray-500">
            Immerse yourself in devotion
          </p>
        </div>
      </div>

      {/* 🪟 Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[320px] shadow-lg">
            
            <h3 className="text-lg font-semibold mb-4 text-orange-600">
              Add to Playlist
            </h3>

            {/* Existing playlists */}
            <div className="max-h-40 overflow-y-auto mb-4">
              {playlists.length === 0 ? (
                <p className="text-sm text-gray-500">No playlists yet</p>
              ) : (
                playlists.map((pl) => (
                  <div
                    key={pl._id}
                    onClick={() => addToPlaylist(pl._id)}
                    className="p-2 rounded cursor-pointer hover:bg-orange-100"
                  >
                    {pl.name}
                  </div>
                ))
              )}
            </div>

            {/* ➕ Create new playlist */}
            <div className="border-t pt-3">
              <input
                type="text"
                placeholder="New playlist name"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                className="w-full border p-2 rounded mb-2"
              />

              <button
                onClick={createPlaylist}
                className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600"
              >
                Create & Add
              </button>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="mt-3 text-sm text-gray-500 w-full"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}