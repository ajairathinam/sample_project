export const validateLogin = (username: string, password: string) => {
  if (username.trim() === '' || password.trim() === '') {
    return 'Username and password cannot be empty.';
  }

  if (password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }

  return null; // No validation errors
};
export const validateUsername = (username: string): string => {
  if (!username.trim()) {
    return 'Username is required';
  }

  if (username.length < 3) {
    return 'Username must be at least 3 characters';
  }

  return '';
};

export const validateEmail = (email: string): string => {
  if (!email.trim()) {
    return 'Email is required';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return 'Enter a valid email';
  }

  return '';
};
export const validatePassword = (password: string): string => {
  if (!password.trim()) {
    return 'Password is required';
  }

  // if (password.length < 8) {
  //   return 'Password must be at least 8 characters';
  // }

  const uppercaseCount = (password.match(/[A-Z]/g) || []).length;
  const numberCount = (password.match(/[0-9]/g) || []).length;
  const specialCount = (password.match(/[^A-Za-z0-9]/g) || []).length;

  // if (uppercaseCount < 2) {
  //   return 'Password must contain at least 2 uppercase letters';
  // }

  // if (numberCount < 3) {
  //   return 'Password must contain at least 3 numbers';
  // }

  if (specialCount < 1) {
    return 'Password must contain at least 1 special character';
  }

  return '';
};
export const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
): string => {
  if (!confirmPassword) {
    return 'Confirm Password is required';
  }

  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }

  return '';
};

export const validateRegister = (
  username: string,
  email: string,
  password: string,
  confirmPassword: string,
) => {
  const errors: any = {};

  const usernameError = validateUsername(username);
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  const confirmPasswordError = validateConfirmPassword(
    password,
    confirmPassword,
  );

  if (usernameError) errors.username = usernameError;
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  if (confirmPasswordError)
    errors.confirmPassword = confirmPasswordError;

  return errors;
};