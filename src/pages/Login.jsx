import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, googleLogin } from '../features/auth/authThunk';
import { clearAuthError } from '../features/auth/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState(
    {
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    dispatch(clearAuthError());
    setFormData({
      ...formData, [e.target.name]: e.target.value,
    });

  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(loginUser(formData)).unwrap();

      toast.success("Login Successful!")

      setFormData({
        email: "",
        password: "",
      });
      navigate("/");
    } catch (error) {

    }
  };

  const handleGoogleLogin = async () => {
    try {
      await dispatch(googleLogin()).unwrap();
      toast.success("logged in with Google")
      navigate("/")
    } catch (error) { }
  }

  return (
    <div className='min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600'>
      <div className="w-full max-w-md bg-white/20  backdrop-blur-lg rounded-2x1 shadow-xl p-8">
        <h2 className='text-3x1 font-bold text-white text-center mb-6'>
          Welcome Back!
        </h2>
        {
          error && (
            <p className="bg-red-500/80 text-white text-sm p-2 rounded mb-4 ">
              {error}
            </p>
          )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white mb-1">Email</label>
            <input type="email"
              name="email"
              required
              onChange={handleChange}
              value={formData.email}
              placeholder='Example@test.com'
              className="w-full px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-white" />

            <label className="block text-white mb-1">Password</label>
            <input type="password"
              name="password"
              required
              onChange={handleChange}
              value={formData.password}
              placeholder='******'
              className="w-full px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-white" />
          </div>
          <button type='submit'
            className='w-full bg-white text-purple-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition'
            disabled={loading}
          >
            {loading ? "logging In..." : "Login"}
          </button>
            <button type='button'
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-white text-gray-800 font-semibold py-2 rounded-lg hover:bg-gray-200 transition">
          <img src="https://imagepng.org/wp-content/uploads/2019/08/google-icon-1.png" alt="Google" className='w-5 h-5' />
          Continue with Google
        </button>
        </form>
        <p className="text-white text-sm text-center mt-6">
          Don't have an account {" "}
          <Link to="/register" className='underline font-semibold'>
            Register
          </Link>
        </p>
      
      </div>


    </div>
  );
}


export default Login;
