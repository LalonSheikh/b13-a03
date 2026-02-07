function validOtp(otp) {
  // You have to write your code here
  let otpValue = otp;
  if (otpValue.length === 8 && typeof otpValue === "string") {
    return true;
  } else if (typeof otpValue !== "string") {
    return "Invalid";
  } else if (otpValue.startsWith("ph-") === 0) {
    return true;
  }
  return false;
}
// const otpValue = validOtp("ph-10985");
// const otpValue = validOtp("ph-1234");
// const otpValue = validOtp(["ph-10985"]);
const otpValue = validOtp(12345678);
console.log(otpValue);
