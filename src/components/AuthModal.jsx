import { useState } from 'react'
import SignIn from './SignIn'
import SignUp from './SignUp'

export default function AuthModal({ isOpen, onClose }) {
  const [isSignIn, setIsSignIn] = useState(true)

  const switchToSignIn = () => {
    setIsSignIn(true)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col">
        {/* Header with Close Button */}
        <div className="flex justify-end p-2">
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition text-2xl leading-none w-6 h-6 flex items-center justify-center cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Form Content - Scrollable */}
        <div className="px-6 pb-6 overflow-y-auto scrollbar-hide max-h-[calc(80vh-120px)]">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            {isSignIn ? 'Sign In' : 'Create Account'}
          </h2>
          {isSignIn ? (
            <SignIn />
          ) : (
            <SignUp onSignUpSuccess={switchToSignIn} />
          )}
        </div>

        {/* Toggle Between Sign In and Sign Up */}
        <div className="px-6 py-3 bg-gray-50 rounded-b-2xl text-center border-t border-gray-200">
          <p className="text-xs text-gray-700">
            {isSignIn ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setIsSignIn(!isSignIn)}
              className="text-red-900 font-bold hover:text-red-800 transition cursor-pointer"
            >
              {isSignIn ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
