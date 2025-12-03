const Welcome = () => {
  return (
    <div className="bg-white border-2 border-gray-500 p-4 w-full h-full overflow-y-auto">
      {/* Marquee Element */}
      <div className="bg-black text-green-400 overflow-hidden whitespace-nowrap mb-6 border-2 border-gray-600">
        <div className="animate-marquee inline-block py-1 font-mono">
          +++ WELCOME TO THE ULTIMATE BIG CAT RESOURCE +++ DON'T FORGET TO SIGN THE GUESTBOOK +++ RAWWRRR +++
        </div>
      </div>

      <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-yellow-500 mb-6 drop-shadow-md">
        Welcome to the Wild!
      </h1>

      <div className="flex flex-col items-center gap-4">
        <div className="bg-yellow-100 border-2 border-dashed border-red-500 p-4 text-center w-3/4">
          <p className="font-bold blink">🚧 UNDER CONSTRUCTION 🚧</p>
          <p className="text-sm mt-2">
            Hi! I made this site for my finals. It's all about the coolest cats on the planet.
            Click the buttons on the left to learn more!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="text-6xl text-center">🦁</div>
            <div className="text-6xl text-center">🐯</div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
