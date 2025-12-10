import { useState } from 'react'
import Swal from 'sweetalert2'
import { signUp } from '../utils/auth'

export default function SignUp({ onSignUpSuccess }) {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    studentId: '',
    yearLevel: '',
    course: '',
    password: '',
    confirmPassword: '',
  })

  const [passwordMatch, setPasswordMatch] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Check if passwords match
    if (name === 'confirmPassword' || name === 'password') {
      const newFormData = { ...formData, [name]: value }
      setPasswordMatch(newFormData.password === newFormData.confirmPassword)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      setPasswordMatch(false)
      return
    }

    setLoading(true)

    const result = await signUp(formData)

    if (result.success) {
      Swal.fire({
        icon: 'success',
        title: 'Account Created!',
        text: 'Your account has been created successfully. You can now sign in.',
        confirmButtonColor: '#7f1d1d',
        confirmButtonText: 'OK',
      }).then(() => {
        // Switch to sign in form
        if (onSignUpSuccess) {
          onSignUpSuccess()
        }
      })
      setFormData({
        fullname: '',
        email: '',
        studentId: '',
        yearLevel: '',
        course: '',
        password: '',
        confirmPassword: '',
      })
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Sign Up Failed',
        text: result.error || 'Failed to create account',
        confirmButtonColor: '#7f1d1d',
        confirmButtonText: 'Try Again',
      })
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Full Name Input */}
      <div>
        <label htmlFor="fullname" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Full Name
        </label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          placeholder="Enter your full name"
          value={formData.fullname}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
          required
        />
      </div>

      {/* Email Address Input */}
      <div>
        <label htmlFor="email" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your school email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
          required
        />
      </div>

      {/* Student ID Input */}
      <div>
        <label htmlFor="studentId" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Student ID
        </label>
        <input
          type="text"
          id="studentId"
          name="studentId"
          placeholder="Enter your student id"
          value={formData.studentId}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
          required
        />
      </div>

      {/* Year Level Input */}
      <div>
        <label htmlFor="yearLevel" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Year Level
        </label>
        <select
          id="yearLevel"
          name="yearLevel"
          value={formData.yearLevel}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
          required
        >
          <option value="">Select your year level</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>
      </div>

      {/* Course Input */}
      <div>
        <label htmlFor="course" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Course
        </label>
        <select
          id="course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
          required
        >
          <option value="">Select your college course</option>
          <option value="BSIT">BSIT</option>
          <option value="BSCS">BSCS</option>
        </select>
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
            placeholder="Create a password"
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

      {/* Confirm Password Input */}
      <div>
        <label htmlFor="confirmPassword" className="block text-xs font-semibold text-gray-800 mb-1.5">
          Confirm Password
        </label>
        <div className="relative">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm pr-9 ${
              passwordMatch
                ? 'border-gray-300 focus:ring-red-900'
                : 'border-red-500 focus:ring-red-500'
            }`}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition cursor-pointer"
          >
            {showConfirmPassword ? (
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
        {!passwordMatch && (
          <p className="text-red-600 text-xs mt-0.5 font-medium">Passwords do not match</p>
        )}
      </div>

      {/* Terms and Conditions */}
      <div className="flex items-start gap-2 pt-1">
        <input
          type="checkbox"
          id="terms"
          className="mt-0.5 rounded border-gray-300 text-red-900 focus:ring-red-900 cursor-pointer w-3.5 h-3.5"
          required
        />
        <label htmlFor="terms" className="text-xs text-gray-700 leading-tight cursor-pointer">
          I agree to the <a href="#" className="text-red-900 font-medium hover:text-red-800 cursor-pointer">Terms of Service</a> and <a href="#" className="text-red-900 font-medium hover:text-red-800 cursor-pointer">Privacy Policy</a>
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-red-900 text-white font-bold py-2 rounded-lg hover:bg-red-800 transition duration-200 shadow-md hover:shadow-lg mt-2 text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Creating Account...' : 'Create Account'}
      </button>

    </form>
  )
}
