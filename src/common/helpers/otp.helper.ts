export const generateOTP = () => {
  return {
    otp: Math.ceil(Math.random() * 9999 + 10000).toString(),
    otpExpiry: new Date(Date.now() + 60 * 60 * 1000),
  };
};
