import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { signIn, setCurrentUser } from '../utils/auth'

export default function SignIn() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    setLoading(true)

    const result = await signIn(formData.email, formData.password)

    if (result.success) {
      Swal.fire({
        icon: 'success',
        title: 'Welcome!',
        text: 'You have signed in successfully.',
        confirmButtonColor: '#7f1d1d',
        confirmButtonText: 'OK',
      }).then(() => {
        setCurrentUser(result.data)
        setFormData({
          email: '',
          password: '',
        })
        // Redirect based on user role
        if (result.data.role === 'admin') {
          navigate('/admin/dashboard')
        } else if (result.data.role === 'teacher') {
          navigate('/teacher/dashboard')
        } else {
          navigate('/dashboard')
        }
      })
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Sign In Failed',
        text: result.error || 'Failed to sign in',
        confirmButtonColor: '#7f1d1d',
        confirmButtonText: 'Try Again',
      })
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Email Input */}
      <div>
        <label htmlFor="email" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
          required
        />
      </div>

      {/* Password Input */}
      <div>
        <label htmlFor="password" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm pr-9"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition cursor-pointer"
          >
            {showPassword ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0M15.232 5.578A10.05 10.05 0 0112 5c-4.478 0-8.268 2.943-9.543 7a10.064 10.064 0 003.213 5.667m5.396-3.733A3.375 3.375 0 1015 9.375" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Forgot Password Link */}
      <div className="text-right pt-1">
        <a href="#" className="text-xs text-red-900 hover:text-red-800 font-medium transition cursor-pointer">
          Forgot Password?
        </a>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-red-900 text-white font-bold py-2 rounded-lg hover:bg-red-800 transition duration-200 shadow-md hover:shadow-lg text-sm mt-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Signing In...' : 'Sign In'}
      </button>

    </form>
  )
}
