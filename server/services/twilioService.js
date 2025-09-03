const twilio = require('twilio');
const Otp = require('../models/Otp');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

// Validate Twilio credentials
if (!accountSid || !authToken || !twilioPhoneNumber) {
  console.error('❌ Twilio credentials are missing. Please set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER in your .env file.');
  throw new Error('Twilio credentials are required');
}

const client = twilio(accountSid, authToken);

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTP = async (phone) => {
  try {
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Save OTP to database
    await Otp.create({ phone, otp, expiresAt });

    // Send SMS via Twilio
    const message = await client.messages.create({
      body: `Your OTP for FindMyPG is: ${otp}. It expires in 5 minutes.`,
      from: twilioPhoneNumber,
      to: phone
    });

    console.log('OTP sent successfully:', message.sid);
    return { success: true, message: 'OTP sent successfully' };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return { success: false, message: 'Failed to send OTP' };
  }
};

const verifyOTP = async (phone, otp) => {
  try {
    const otpRecord = await Otp.findOne({ phone, otp }).sort({ createdAt: -1 });

    if (!otpRecord) {
      return { success: false, message: 'Invalid OTP' };
    }

    if (otpRecord.expiresAt < new Date()) {
      return { success: false, message: 'OTP expired' };
    }

    // Delete the OTP after verification
    await Otp.deleteOne({ _id: otpRecord._id });

    return { success: true, message: 'OTP verified successfully' };
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return { success: false, message: 'Failed to verify OTP' };
  }
};

module.exports = { sendOTP, verifyOTP };
