import { useEffect, useState } from "react";
import API from "../api/api";
import SongCard from "../components/SongCards";
import Navbar from "../components/Navbar";

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);

  useEffect(() => {
    const fetchSongs = async () => {
      const res = await API.get("/bhajans");
      setSongs(res.data);
      setFilteredSongs(res.data);
    };
    fetchSongs();
  }, []);

  // 🔍 search function
  const handleSearch = (query) => {
    if (!query) {
      setFilteredSongs(songs);
      return;
    }

    const filtered = songs.filter((song) =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artist.toLowerCase().includes(query.toLowerCase()) ||
      song.deity?.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredSongs(filtered);
  };

  return (
    <div>
      <Navbar onSearch={handleSearch} />

      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4 text-deepSaffron">
          🙏 Bhajans
        </h2>

        {filteredSongs.length === 0 ? (
          <p className="text-gray-500">No bhajans found</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredSongs.map((song) => (
              <SongCard key={song._id} song={song} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}