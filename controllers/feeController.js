import User from "../models/User.js";
import nodemailer from "nodemailer";

// 1. Fetch users whose fees are due in exactly 7 days OR are already overdue
export const getFeeAlerts = async (req, res) => {
  try {
    const today = new Date();
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(today.getDate() + 7);

    // Find users where nextDueDate is between now and 7 days from now
    // OR nextDueDate is less than today (already pending)
    const usersToNotify = await User.find({
      nextDueDate: { $lte: sevenDaysFromNow },
      membershipStatus: "active",
    }).sort({ nextDueDate: 1 });

    res.status(200).json(usersToNotify);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. The Email Dispatcher
export const sendEmailNotification = async (req, res) => {
  const { email, name, dueDate } = req.body;

  // Gmail Transporter
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // This must be a "Gmail App Password"
    },
  });

  const mailOptions = {
    from: `"Gym Management" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Friendly Reminder: Gym Fees Due Soon 🏋️",
    html: `
      <div style="font-family: sans-serif; border: 1px solid #ddd; padding: 20px;">
        <h2>Hello, ${name}!</h2>
        <p>This is a friendly reminder from your gym. Your membership fees are due on <b>${new Date(dueDate).toDateString()}</b>.</p>
        <p>Please ensure payment to avoid any interruption in your workout sessions.</p>
        <br />
        <p>Stay Fit,<br />The Gym Team</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: `Email sent to ${name}` });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
