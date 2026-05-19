import logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';
import google from '../assets/google.webp';
import { RxEyeOpen } from "react-icons/rx";
import { GoEyeClosed } from "react-icons/go";
import { useState, useContext } from 'react';
import { authDataContext } from '../context/Authcontext';
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';

function Registration() {

  const [show, setShow] = useState(false);

  const { serverURL } = useContext(authDataContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Normal Signup
  const handleSignup = async (e) => {

    e.preventDefault();

    try {

      const result = await axios.post(
        `${serverURL}/api/auth/registration`,
        {
          name,
          email,
          password
        },
        {
          withCredentials: true
        }
      );

      console.log(result.data);

      navigate('/login');

    } catch (error) {

      console.log(
        error.response?.data || error.message
      );

    }

  };

  // Google Signup
  const googleSignup = async () => {

    try {

      const response = await signInWithPopup(
        auth,
        provider
      );

      const user = response.user;

      const name = user.displayName;

      const email = user.email;

      const result = await axios.post(
        `${serverURL}/api/auth/googlelogin`,
        {
          name,
          email
        },
        {
          withCredentials: true
        }
      );

      console.log(result.data);

      navigate('/');

    } catch (error) {

      console.log(
        error.response?.data || error.message
      );

    }

  };

  return (

    <div className="w-screen min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] text-white flex flex-col items-center px-4 overflow-hidden relative">

      {/* Background Glow */}
      <div className='absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-3xl'></div>

      <div className='absolute bottom-[-120px] right-[-100px] w-[320px] h-[320px] bg-cyan-400/20 rounded-full blur-3xl'></div>

      {/* Navbar */}
      <div
        className="w-full h-[80px] flex items-center justify-start px-2 sm:px-6 gap-3 cursor-pointer z-10"
        onClick={() => navigate('/')}
      >

        <div className='w-[42px] h-[42px] rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center backdrop-blur-lg shadow-lg'>

          <img
            className="w-[28px] h-[28px] object-contain"
            src={logo}
            alt="logo"
          />

        </div>

        <h1 className='text-[26px] font-bold tracking-wider bg-gradient-to-r from-blue-400 to-cyan-300 text-transparent bg-clip-text'>
          MAY
        </h1>

      </div>

      {/* Heading */}
      <div className='w-full flex items-center justify-center flex-col gap-3 mt-6 mb-10 text-center px-2 z-10'>

        <span className='text-[32px] sm:text-[42px] font-bold leading-tight'>

          Create Your
          <span className='bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent'>
            {" "}Account
          </span>

        </span>

        <span className='text-[15px] sm:text-[17px] text-[#c7c7c7] max-w-[500px] leading-relaxed'>
          Join MAY and experience a modern AI powered shopping platform with secure authentication.
        </span>

      </div>

      {/* Card */}
      <div className='w-full max-w-[470px] bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[32px] shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-7 sm:p-9 mb-10 z-10'>

        <form
          className='flex flex-col gap-6'
          onSubmit={handleSignup}
        >

          {/* Google Signup */}
          <button
            type="button"
            onClick={googleSignup}
            className="w-full h-[58px] bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl flex items-center justify-center gap-3 cursor-pointer font-medium text-[15px] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >

            <img
              className="w-[24px] h-[24px] object-contain"
              src={google}
              alt="Google"
            />

            <span className='tracking-wide'>
              Continue with Google
            </span>

          </button>

          {/* OR */}
          <div className='flex items-center justify-center gap-3'>

            <div className='flex-1 h-[1px] bg-white/10'></div>

            <span className='text-[#b8b8b8] text-[13px] tracking-[3px]'>
              OR
            </span>

            <div className='flex-1 h-[1px] bg-white/10'></div>

          </div>

          {/* Inputs */}
          <div className='flex flex-col gap-5'>

            {/* Username */}
            <div className='flex flex-col gap-2'>

              <label className='text-[14px] text-[#d1d5db] font-medium'>
                Username
              </label>

              <input
                className='w-full h-[56px] bg-white/5 border border-white/10 rounded-2xl px-5 outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300 placeholder:text-[#8e8e8e] text-[15px]'
                type="text"
                placeholder="Enter your username"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

            </div>

            {/* Email */}
            <div className='flex flex-col gap-2'>

              <label className='text-[14px] text-[#d1d5db] font-medium'>
                Email Address
              </label>

              <input
                className='w-full h-[56px] bg-white/5 border border-white/10 rounded-2xl px-5 outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300 placeholder:text-[#8e8e8e] text-[15px]'
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

            </div>

            {/* Password */}
            <div className='flex flex-col gap-2'>

              <label className='text-[14px] text-[#d1d5db] font-medium'>
                Password
              </label>

              <div className='relative w-full'>

                <input
                  className='w-full h-[56px] bg-white/5 border border-white/10 rounded-2xl px-5 pr-14 outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300 placeholder:text-[#8e8e8e] text-[15px]'
                  type={show ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                {/* Eye Icons */}
                <div className='absolute right-5 top-1/2 -translate-y-1/2 w-[24px] h-[24px] cursor-pointer'>

                  {
                    !show &&
                    <RxEyeOpen
                      className='absolute top-0 left-0 text-[22px] text-[#9ca3af] hover:text-white transition-all duration-300'
                      onClick={() => setShow(!show)}
                    />
                  }

                  {
                    show &&
                    <GoEyeClosed
                      className='absolute top-0 left-0 text-[22px] text-[#9ca3af] hover:text-white transition-all duration-300'
                      onClick={() => setShow(!show)}
                    />
                  }

                </div>

              </div>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className='w-full h-[58px] rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-semibold text-[16px] shadow-[0_10px_40px_rgba(59,130,246,0.4)] mt-2 tracking-wide'
            >
              Create Account
            </button>

            {/* Login Redirect */}
            <p className='text-center text-[14px] text-[#c4c4c4] mt-3'>

              Already have an account?{" "}

              <span
                className='text-cyan-300 cursor-pointer hover:text-cyan-200 transition-all duration-300 font-medium'
                onClick={() => navigate('/login')}
              >
                Login
              </span>

            </p>

          </div>

        </form>

      </div>

    </div>

  );
}

export default Registration;