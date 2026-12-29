# 🔐 Password Strength Analyzer

<div align="center">

### Secure Your Digital Life

A simple, interactive web application that analyzes password strength in real time and provides instant security feedback.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

[🚀 Live Demo](#-live-demo) • [✨ Features](#-features) • [⚙️ Installation](#️-installation-and-setup)

</div>

---

## 📌 About the Project

**Password Strength Analyzer** is a browser-based application developed using HTML, CSS, and JavaScript.

The application evaluates password strength by checking important security requirements and provides immediate feedback through a visual strength indicator, percentage score, and security messages.

The main objective of this project is to help users understand basic password security requirements and encourage the creation of stronger passwords.

## ✨ Features

- **Real-Time Password Analysis:** Analyzes password strength while typing.
- **Strength Percentage:** Displays a visual progress bar and percentage score.
- **Show / Hide Password:** Allows users to toggle password visibility.
- **Security Requirements:** Checks five essential password conditions.
- **Crack-Time Feedback:** Displays an illustrative strength-based time category.
- **Copy Password:** Allows users to copy their entered password.
- **Interactive Interface:** Provides instant visual feedback and security messages.
- **Separate Code Structure:** HTML, CSS, and JavaScript are maintained in separate files.

## 🔍 Password Security Checks

The application evaluates passwords against five conditions:

| Requirement | Description |
|---|---|
| Length | Minimum 8 characters |
| Uppercase | At least one capital letter |
| Lowercase | At least one small letter |
| Number | At least one numeric digit |
| Symbol | At least one special character |

Each satisfied condition contributes 20% to the total score.

### 📊 Strength Classification

| Score | Strength | Feedback |
|---|---|---|
| 0–40% | Weak | Needs improvement |
| 60–80% | Medium | Can be stronger |
| 100% | Strong | All five checks passed |

*Note: The crack-time messages are illustrative categories based on the application's rule-based score. They are not actual password-cracking time calculations or security guarantees.*

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Password analysis and interactive functionality |

## 📸 Screenshots

Add your actual application screenshots to the `screenshots` folder.

### Application Interface

![Password Strength Analyzer Interface](screenshots/analyzer-preview.png)

### Password Strength Analysis

![Password Strength Analysis](screenshots/strength-analysis.png)

*Screenshots will appear after adding the corresponding image files to the repository.*

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**Step 1: Clone the repository**

```bash
git clone https://github.com/madhutamil0032-droid/Password-Strength-Analyzer.git
```

**Step 2: Navigate to the project folder**

```bash
cd Password-Strength-Analyzer
```

**Step 3: Open the application**

Open `index.html` in your preferred web browser.

Alternatively, open the folder in Visual Studio Code and use the Live Server extension.

**Step 4: Start testing**

Enter a password and observe the real-time analysis, percentage score, security feedback, and requirement indicators.

### 📁 Project Structure

```text
Password-Strength-Analyzer/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
    ├── analyzer-preview.png
    └── strength-analysis.png
```

## 🚀 Live Demo

The application can be hosted using **GitHub Pages**.

To publish the project:

1. Open the repository on GitHub.
2. Navigate to **Settings**.
3. Select **Pages** from the sidebar.
4. Under Build and deployment, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder.
6. Click **Save**.
7. Wait for GitHub Pages to publish the website.

Once deployment is successful, the expected demo URL is:

`https://madhutamil0032-droid.github.io/Password-Strength-Analyzer/`

**Deployment status:** Enable GitHub Pages to activate the live demo.

## 🧪 Testing Checklist

The following manual test cases can be used to verify the application.

| Test Case | Expected Result |
|---|---|
| Enter an empty password | Default analyzer state is displayed |
| Enter a password shorter than 8 characters | Length requirement remains invalid |
| Enter uppercase and lowercase letters | Corresponding checks become valid |
| Enter numbers | Number requirement becomes valid |
| Enter special characters | Symbol requirement becomes valid |
| Enter a password satisfying all five checks | Strength reaches 100% |
| Click the eye icon | Password visibility toggles |
| Click Copy Password | Password is copied when clipboard access is available |
| Clear the password | Analyzer resets to its initial state |

*These are manual test cases, not an automated test suite.*

## 🔒 Security Notes

- This project performs client-side, rule-based password analysis.
- It does not connect to an external password database.
- The application does not send passwords to a backend server.
- Avoid entering real or sensitive passwords into demonstration websites.
- A high score does not guarantee that a password is secure against every attack.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building interactive web applications.
- Working with HTML, CSS, and JavaScript.
- Handling user input and browser events.
- Implementing conditional logic and regular expressions.
- Updating DOM elements dynamically.
- Creating visual feedback components.
- Understanding basic password security principles.

## 🔮 Future Improvements

- Add automated unit tests.
- Improve password strength estimation using a dedicated password-strength library.
- Add password generation functionality.
- Improve accessibility and mobile responsiveness.
- Add more detailed password security guidance.

## 📄 License

No license file has been added to this repository yet. A license can be selected and added separately to define how others may use, modify, and distribute this project.

---

<div align="center">

### 💜 Developed by Madhumitha J

Computer Science Student | Web Development | Technology Enthusiast

[GitHub Profile](https://github.com/madhutamil0032-droid) • [LinkedIn](https://linkedin.com/in/madhumitha-jayabalu-4baa53334/)

**Thank you for visiting this project!**

⭐ If you find this project useful, consider giving it a star.

</div>
