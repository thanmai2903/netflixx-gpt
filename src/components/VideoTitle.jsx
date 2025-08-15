const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-screen aspect-video pt-[20%] px-6 md:px-24 absolute text-white bg-gradient-to-r from-black">
      <h1 className="mt-10 text-2xl md:text-6xl font-bold">{title}</h1>
      <p className="hidden md:inline-block py-6 w-1/4 text-lg">{overview}</p>
      <div className="">
        <button className="mt-5 rounded-lg bg-white/100 text-black px-5 md:px-9 hover:bg-slate-200 text-lg md:py-3 py-0">
          ▶ Play
        </button>

        <button className="hidden md:inline-block rounded-lg text-white bg-gray-400 px-9 hover:bg-slate-600 bg-opacity-50 text-lg py-3 ml-2">
          ⓘ More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
