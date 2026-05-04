import { Link } from "react-router";

const SignUpPage = () => (
  <div className="min-h-screen bg-[#2D4B3E] flex items-center justify-center p-4 md:p-8">
    {/* Main Container */}
    <div className="bg-[#3A5F4F] w-full max-w-5xl rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl min-h-150">
      {/* Left Side: Illustration (Hidden on mobile) */}
      <div className="hidden md:flex md:w-3/5 bg-white relative p-12 flex-col justify-between rounded-br-[150px]">
        {/* Logo & Header */}

        {/* Christmas Illustration Placeholder */}
        <div className="flex justify-center items-center py-10 flex-col gap-5">
          {/* Ganti dengan URL ilustrasi asli jika ada */}
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/8/87/Logo_IPM.png"
            alt="Christmas Illustration"
            className="max-w-full h-90 object-containt"
          />
          <h1 className="text-3xl text-center font-bold text-[#2D4B3E]">
            Ikatan Pelajar <br /> Muhammadiyah
          </h1>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center text-white relative">
        <h1 className="text-4xl font-semibold mb-8 text-center">
          Hai Pengguna Baru
        </h1>

        <form className="space-y-6" typeof="submit" onSubmit={() => {}}>
          {/* Username */}
          <div>
            <label className="block text-sm mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-[#2D4B3E] border-none rounded-full py-3 px-6 text-white placeholder-gray-400 focus:ring-2 focus:ring-teal-400 outline-none transition-all"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm mb-2">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full bg-[#2D4B3E] border-none rounded-full py-3 px-6 text-white placeholder-gray-400 focus:ring-2 focus:ring-teal-400 outline-none transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-2">Kelas/AsalPimpinan</label>
            <input
              type="text"
              placeholder="Asal Pimpinan / Kelas"
              className="w-full bg-[#2D4B3E] border-none rounded-full py-3 px-6 text-white placeholder-gray-400 focus:ring-2 focus:ring-teal-400 outline-none transition-all"
            />
          </div>

          <button className="w-full bg-[#5BA4A4] hover:bg-[#4d8f8f] text-white font-medium py-3 rounded-full transition-colors mt-4">
            Login
          </button>
        </form>

        {/* Bottom Links */}
        <div className="mt-auto pt-10 text-center space-y-4">
          <Link to={'/login'}>
            <p  className="text-xs text-teal-400 block hover:underline">
              Punya Akun
            </p>
          </Link>
          <p className="text-[10px] text-gray-400">
            Have a problem? Contact us at
            <br />
            <span className="text-teal-400">NOC@maranatha.edu</span>
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default SignUpPage;
