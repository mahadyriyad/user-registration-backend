const validateRegistration = (data) => {
  const errors = {};

  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  }

  if (!data.lastName || data.lastName.trim().length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  }

  if (!data.NIDNumber || data.NIDNumber.trim().length < 10) {
    errors.NIDNumber = 'NID number must be at least 10 characters';
  }

  if (!data.phoneNumber || !/^[0-9]{10,15}$/.test(data.phoneNumber)) {
    errors.phoneNumber = 'Please enter a valid phone number (10-15 digits)';
  }

  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  if (!data.bloodGroup || !validBloodGroups.includes(data.bloodGroup)) {
    errors.bloodGroup = 'Please select a valid blood group';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

module.exports = { validateRegistration };