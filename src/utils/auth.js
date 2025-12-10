import bcryptjs from 'bcryptjs';
import supabase from './supabase';

/**
 * Sign up a new student with their information
 * @param {Object} userData - User data including fullname, email, password, etc.
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
export const signUp = async (userData) => {
  try {
    const {
      fullname,
      email,
      studentId,
      yearLevel,
      course,
      password,
    } = userData;

    // Validate required fields
    if (!fullname || !email || !studentId || !password) {
      return {
        success: false,
        error: 'Missing required fields',
      };
    }

    // Hash the password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Insert user into the users table
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          fullname,
          email,
          studentid: studentId,
          yearlevel: parseInt(yearLevel) || null,
          course: course || null,
          password: hashedPassword,
          role: 'student',
        },
      ])
      .select();

    if (error) {
      // Check for duplicate email or student ID
      if (error.message.includes('duplicate key value')) {
        if (error.message.includes('email')) {
          return {
            success: false,
            error: 'Email already exists',
          };
        }
        if (error.message.includes('studentid')) {
          return {
            success: false,
            error: 'Student ID already exists',
          };
        }
      }
      return {
        success: false,
        error: error.message || 'Failed to create account',
      };
    }

    return {
      success: true,
      data: data[0],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'An unexpected error occurred',
    };
  }
};

/**
 * Sign in a student using email and password
 * @param {string} email - Student's email
 * @param {string} password - Student's password
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
export const signIn = async (email, password) => {
  try {
    if (!email || !password) {
      return {
        success: false,
        error: 'Email and password are required',
      };
    }

    // Fetch the user by email
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return {
        success: false,
        error: 'Invalid email or password',
      };
    }

    if (!data) {
      console.error('No user found with email:', email);
      return {
        success: false,
        error: 'Invalid email or password',
      };
    }

    // Compare passwords - handle both hashed and plain text passwords
    let passwordMatch = false;
    
    console.log('Data from DB:', data);
    console.log('Password from input:', password);
    console.log('Password from DB:', data.password);
    console.log('Direct comparison:', password === data.password);
    
    // First try plain text comparison (for admin accounts created in Supabase)
    if (password === data.password) {
      passwordMatch = true;
      console.log('Plain text match successful');
    } else {
      // Then try bcryptjs comparison (for hashed passwords)
      try {
        passwordMatch = await bcryptjs.compare(password, data.password);
        console.log('Bcrypt comparison result:', passwordMatch);
      } catch (e) {
        console.log('Bcrypt comparison error:', e.message);
        passwordMatch = false;
      }
    }

    if (!passwordMatch) {
      console.log('Password mismatch - authentication failed');
      return {
        success: false,
        error: 'Invalid email or password',
      };
    }

    // Remove password from returned data for security
    const { password: _, ...userWithoutPassword } = data;

    return {
      success: true,
      data: userWithoutPassword,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || 'An unexpected error occurred',
    };
  }
};

/**
 * Get the current logged-in user from session storage
 * @returns {Object|null} The current user or null
 */
export const getCurrentUser = () => {
  const userStr = sessionStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

/**
 * Save user to session storage
 * @param {Object} user - User object to save
 */
export const setCurrentUser = (user) => {
  sessionStorage.setItem('user', JSON.stringify(user));
};

/**
 * Clear user from session storage
 */
export const logout = () => {
  sessionStorage.removeItem('user');
};
