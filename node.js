const express = require("express");
const nodemailer = require("nodemailer");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// Email sender setup
let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "yourgmail@gmail.com",
        pass: "your-app-password"
    }
});

// Store feedback + email it
app.post("/send-feedback", (req, res) => {
    let feedback = req.body;

    let list = JSON.parse(fs.readFileSync("feedback.json"));
    list.push(feedback);
    fs.writeFileSync("feedback.json", JSON.stringify(list, null, 2));

    transporter.sendMail({
        from: "Your Website",
        to: "vikashsha669@gmail.com",
        subject: "New Feedback Received",
        text: `Name: ${feedback.name}\nEmail: ${feedback.email}\nMessage: ${feedback.message}`
    });

    res.send({ success: true });
});

app.listen(3000, () => console.log("Server running: http://localhost:3000"));
