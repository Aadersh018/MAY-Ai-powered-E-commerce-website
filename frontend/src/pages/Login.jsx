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

function Login() {

  const [show, setShow] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { serverURL } = useContext(authDataContext);

  const navigate = useNavigate();

  // Normal Login
  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const result = await axios.post(
        `${serverURL}/api/auth/login`,
        {
          email,
          password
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

  // Google Login
  const googleLogin = async () => {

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

    <div className="w-screen min-h-screen bg-gradient-to-br from-[#141414] via-[#111827] to-[#0c2025] text-white flex flex-col items-center px-4">

      {/* Navbar */}
      <div
        className="w-full h-[80px] flex items-center justify-start px-2 sm:px-6 gap-3 cursor-pointer"
        onClick={() => navigate('/')}
      >

        <img
          className="w-[35px] h-[35px] object-contain"
          src={logo}
          alt="logo"
        />

        <h1 className='text-[24px] font-bold tracking-wide'>
          MAY
        </h1>

      </div>

      {/* Heading */}
      <div className='w-full flex items-center justify-center flex-col gap-2 mt-4 mb-8 text-center px-2'>

        <span className='text-[28px] sm:text-[34px] font-bold'>
          Login Page
        </span>

        <span className='text-[14px] sm:text-[16px] text-[#b4b4b4] max-w-[500px]'>
          Please enter your credentials to login
        </span>

      </div>

      {/* Card */}
      <div className='w-full max-w-[450px] bg-[#ffffff10] border border-[#ffffff20] backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 mb-10'>

        <form
          className='flex flex-col gap-5'
          onSubmit={handleLogin}
        >

          {/* Google Login */}
          <button
            type="button"
            onClick={googleLogin}
            className="w-full h-[52px] bg-[#ffffff12] hover:bg-[#ffffff18] transition-all duration-300 border border-[#ffffff25] rounded-xl flex items-center justify-center gap-3 cursor-pointer font-medium text-[15px]"
          >

            <img
              className="w-[24px] h-[24px] object-contain"
              src={google}
              alt="Google"
            />

            <span>
              Login with Google
            </span>

          </button>

          {/* OR */}
          <div className='flex items-center justify-center gap-3'>

            <div className='flex-1 h-[1px] bg-[#ffffff25]'></div>

            <span className='text-[#b8b8b8] text-[14px]'>
              OR
            </span>

            <div className='flex-1 h-[1px] bg-[#ffffff25]'></div>

          </div>

          {/* Inputs */}
          <div className='flex flex-col gap-4'>

            {/* Email */}
            <input
              className='w-full h-[52px] bg-[#ffffff0d] border border-[#ffffff20] rounded-xl px-4 outline-none focus:border-[#4f9cf9] focus:bg-[#ffffff12] transition-all duration-300 placeholder:text-[#9f9f9f]'
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            {/* Password */}
            <div className='relative w-full'>

              <input
                className='w-full h-[52px] bg-[#ffffff0d] border border-[#ffffff20] rounded-xl px-4 pr-14 outline-none focus:border-[#4f9cf9] focus:bg-[#ffffff12] transition-all duration-300 placeholder:text-[#9f9f9f]'
                type={show ? "text" : "password"}
                placeholder="Password"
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
                    className='absolute top-0 left-0 text-[22px] text-[#9f9f9f] hover:text-white transition-all duration-300'
                    onClick={() => setShow(!show)}
                  />
                }

                {
                  show &&
                  <GoEyeClosed
                    className='absolute top-0 left-0 text-[22px] text-[#9f9f9f] hover:text-white transition-all duration-300'
                    onClick={() => setShow(!show)}
                  />
                }

              </div>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className='w-full h-[52px] rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-semibold text-[16px] shadow-lg mt-2'
            >
              Login
            </button>

            {/* Register Redirect */}
            <p className='text-center text-[14px] text-[#bdbdbd] mt-2'>

              Create new account{" "}

              <span
                className='text-[#60a5fa] cursor-pointer hover:underline'
                onClick={() => navigate('/registration')}
              >
                Register
              </span>

            </p>

          </div>

        </form>

      </div>

    </div>

  );
}

export default Login;