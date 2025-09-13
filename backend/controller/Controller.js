const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.API_SENDGRID);

const sendEmailController = async (req, res) => {
  try {
    const { name, email, msg } = req.body;

    if (!name || !email || !msg) {
      return res.status(400).send({
        success: false,
        message: "Please Provide All Fields",
      });
    }

    // check API key load ho rahi hai ya nahi
    console.log("SG API:", process.env.API_SENDGRID ? "Loaded" : "Not Loaded");

    const mailOptions = {
      to: "aakashkumar65009@gmail.com",      // receiver
      from: "apdiggal8449@gmail.com",        // verified sender
      subject: "Regarding Mern Portfolio App",
      html: `
        <h5>Detail Information</h5>
        <ul>
          <li>Name: ${name}</li>
          <li>Email: ${email}</li>
          <li>Message: ${msg}</li>
        </ul>
      `,
    };

    await sgMail.send(mailOptions);

    return res.status(200).send({
      success: true,
      message: "Your Message Sent Successfully",
    });
} catch (error) {
  console.error("SendGrid Error:", error.response ? error.response.body : error);
  return res.status(500).send({
    success: false,
    message: "Send Email API Error",
    error: error.message,
  });
}
};

module.exports = { sendEmailController };