import { ArrowRight } from "lucide-react";
import { useState } from "react";

// Footer Component
function Footer() {
  return (
    <footer className="border-t-2 border-black bg-[#1A1A1A] mt-10 p-6 shadow-[4px_4px_0_0_black]">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 text-white">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold uppercase tracking-wide">Spotify</h1>

        {/* Quick Links */}
        <nav className="flex gap-6 text-lg font-semibold">
          <a href="#" className="hover:underline hover:text-[#00CED1]">About</a>
          <a href="#" className="hover:underline hover:text-[#00CED1]">Get Spotify</a>
          <a href="#" className="hover:underline hover:text-[#00CED1]">Mobile</a>
          <a href="#" className="hover:underline hover:text-[#00CED1]">Help</a>
          <a href="#" className="hover:underline hover:text-[#00CED1]">Blog</a>
        </nav>

        {/* Copyright */}
        <p className="text-sm mt-2 lg:mt-0">© 2025 Retro Spotify. All rights reserved.</p>
      </div>
    </footer>
  );
}

// Main App Component
export default function App() {
  const playlist = [
    // 90's Hindi
    { title: "Pehla Nasha", artist: "Jo Jeeta Wohi Sikandar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", language: "Hindi" },
    { title: "Chaiyya Chaiyya", artist: "Dil Se", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", language: "Hindi" },
    { title: "Tujhe Dekha To", artist: "Dilwale Dulhania Le Jayenge", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", language: "Hindi" },
    { title: "Ae Mere Humsafar", artist: "Baazigar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", language: "Hindi" },
    { title: "Mera Dil Bhi Kitna Pagal Hai", artist: "Saajan", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", language: "Hindi" },
    { title: "Humma Humma", artist: "Bombay", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", language: "Hindi" },
    { title: "Yeh Kaali Kaali Aankhen", artist: "Baazigar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", language: "Hindi" },
    { title: "Chandni Raat Hai", artist: "Chandni", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", language: "Hindi" },
    { title: "Keh Do Ke Tum", artist: "Tezaab", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", language: "Hindi" },
    { title: "Pyar Hua Ikrar Hua", artist: "Shree 420", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", language: "Hindi" },

    // 90's Kannada
    { title: "Huttidare Kannada", artist: "Rajkumar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", language: "Kannada" },
    { title: "Anuraga Aralithu", artist: "Shivarajkumar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", language: "Kannada" },
    { title: "O Mallige Ninnondige", artist: "Rajkumar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", language: "Kannada" },
    { title: "Rajkumari", artist: "V. Ravichandran", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", language: "Kannada" },
    { title: "Hosa Belaku", artist: "Rajkumar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", language: "Kannada" },
    { title: "Neene Neene", artist: "Shivarajkumar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", language: "Kannada" },
    { title: "Premaloka", artist: "V. Ravichandran", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3", language: "Kannada" },
    { title: "Anjada Gandu", artist: "Rajkumar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3", language: "Kannada" },
    { title: "Belli Modagalu", artist: "Shivarajkumar", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3", language: "Kannada" },
    { title: "Janumada Jodi", artist: "V. Ravichandran", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3", language: "Kannada" },

    // 90's English
    { title: "Smells Like Teen Spirit", artist: "Nirvana", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-21.mp3", language: "English" },
    { title: "Wonderwall", artist: "Oasis", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-22.mp3", language: "English" },
    { title: "Losing My Religion", artist: "R.E.M.", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-23.mp3", language: "English" },
    { title: "My Heart Will Go On", artist: "Celine Dion", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-24.mp3", language: "English" },
    { title: "November Rain", artist: "Guns N' Roses", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-25.mp3", language: "English" },
    { title: "I Will Always Love You", artist: "Whitney Houston", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-26.mp3", language: "English" },
    { title: "Black or White", artist: "Michael Jackson", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-27.mp3", language: "English" },
    { title: "Tears in Heaven", artist: "Eric Clapton", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-28.mp3", language: "English" },
    { title: "Zombie", artist: "The Cranberries", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-29.mp3", language: "English" },
    { title: "Under the Bridge", artist: "Red Hot Chili Peppers", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-30.mp3", language: "English" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    const audio = document.getElementById("retro-player");
    if (isPlaying) audio.pause();
    else audio.play();
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    const newIndex = (currentIndex + 1) % playlist.length;
    setCurrentIndex(newIndex);
    const audio = document.getElementById("retro-player");
    audio.src = playlist[newIndex].url;
    audio.play();
    setIsPlaying(true);
  };

  const prevSong = () => {
    const newIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    setCurrentIndex(newIndex);
    const audio = document.getElementById("retro-player");
    audio.src = playlist[newIndex].url;
    audio.play();
    setIsPlaying(true);
  };

  const currentSong = playlist[currentIndex];

  return (
    <main
      className="h-full text-white font-mono px-6 py-4"
      style={{
        fontFamily: "'Press Start 2P', monospace",
        background: "linear-gradient(135deg, #393636ff, #968f8fff)"
      }}
    >
     {/* // Navbar Buttons with Hover Effect */}
<header className="flex justify-between items-center px-6 py-4 border-b-2 border-black mb-6">
  <h1
  className="text-3xl font-extrabold tracking-wide uppercase cursor-pointer 
             transition-all duration-100 hover:text-[#00CED1] hover:shadow-[0_0_10px_#00CED1] hover:translate-x-[1px] hover:translate-y-[1px]"
>
  Spotify
</h1>

  <nav className="flex gap-4">
    {["About", "Get Spotify", "Mobile", "Help", "Blog"].map((section, idx) => (
      <button
        key={idx}
        className="bg-[#1A1A1A] border-2 border-black text-white px-4 py-2 font-bold uppercase shadow-[4px_4px_0_0_black] 
                   hover:bg-[#00CED1] hover:text-black hover:shadow-[0_0_10px_#00CED1] hover:translate-x-[1px] hover:translate-y-[1px]
                   transition-all duration-200"
      >
        {section}
      </button>
    ))}
  </nav>
</header>


      {/* Hero Image */}
      <div className="relative w-full flex justify-center mb-6">
        <img
          src="/hero.jpg"
          alt="Retro Spotify"
          className="w-[350px] lg:w-[450px] border-4 border-black shadow-[8px_8px_0_0_black]"
        />
      </div>

      {/* Now Playing Section */}
      <div className="border-2 border-black p-4 bg-[#1A1A1A] shadow-[6px_6px_0_0_black] mb-10 text-white">
        <p className="font-bold mb-2">Now Playing 🎵</p>
        <p className="mb-2">{currentSong.title} - {currentSong.artist} ({currentSong.language})</p>
        <audio id="retro-player" controls className="w-full" src={currentSong.url} />
        <div className="mt-3 flex justify-between gap-2">
          <button
            onClick={prevSong}
            className="flex-1 bg-[#00CED1] border-2 border-black text-white px-2 py-2 font-bold shadow-[4px_4px_0_0_black] hover:shadow-[0_0_10px_#00CED1] hover:translate-x-[1px] hover:translate-y-[1px]"
          >
            ⏮ Previous
          </button>
          <button
            onClick={toggleMusic}
            className="flex-1 bg-[#00CED1] border-2 border-black text-white px-2 py-2 font-bold shadow-[4px_4px_0_0_black] hover:shadow-[0_0_10px_#00CED1] hover:translate-x-[1px] hover:translate-y-[1px]"
          >
            {isPlaying ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            onClick={nextSong}
            className="flex-1 bg-[#00CED1] border-2 border-black text-white px-2 py-2 font-bold shadow-[4px_4px_0_0_black] hover:shadow-[0_0_10px_#00CED1] hover:translate-x-[1px] hover:translate-y-[1px]"
          >
            ⏭ Next
          </button>
        </div>
      </div>

      {/* Navbar Sections Containers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {["About", "Get Spotify", "Mobile", "Help", "Blog"].map((section, idx) => (
          <section
            key={idx}
            className={`border-2 border-black p-4 bg-[#1A1A1A] shadow-[4px_4px_0_0_black] hover:shadow-[0_0_10px_#00CED1] hover:translate-x-[1px] hover:translate-y-[1px] transition ${section === "Blog" ? "lg:col-span-2" : ""}`}
          >
            <h2 className="text-xl font-bold mb-2">{section}</h2>
            <p>
              {section === "About" && "Spotify is a digital music service that gives you access to millions of songs and podcasts from all over the world."}
              {section === "Get Spotify" && "Download Spotify on your computer, mobile, or tablet and start listening to your favorite songs instantly."}
              {section === "Mobile" && "Enjoy Spotify on the go with our mobile apps for iOS and Android, keeping your music with you everywhere."}
              {section === "Help" && "Need assistance? Check out our help center for FAQs, troubleshooting guides, and customer support."}
              {section === "Blog" && "Read the latest news, updates, and insights about music, artists, and Spotify features on our official blog."}
            </p>
          </section>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
