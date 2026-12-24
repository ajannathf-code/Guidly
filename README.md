# Guidly – Your Digital Guide

**Guidly** is an AI-powered Chrome extension designed to help people navigate everyday online tasks, particularly bill payments, online forms, and service portals.

It guides users through websites one step at a time by highlighting the next button or input field, explaining what to do in their preferred language, and reading instructions aloud.

Guidly aims to make essential online services easier to understand and navigate, especially for people who may find digital interfaces confusing or difficult to use.

## 🎬 Promotional Video

Watch the Guidly promotional video to see the concept, features, and user experience in action.

**[▶ Watch the Guidly Promotional Video](https://drive.google.com/file/d/1ngHdfOZ3GmKroeOVh3a6T59tDEiTxa6g/view?usp=sharing)**

## 🏆 Hackathon

Built for **GenHacks 2026**

- Open Track
- AI, Agentic Systems and Dev Tools Track

## ✨ Features

### 1. Step-by-Step Guidance
Users can type or speak their goal, such as "Pay my electricity bill". Guidly analyzes the webpage and guides them through the process by highlighting the next relevant button or input field and explaining what action to take.

### 2. Forms and Choices
Guidly reads questions, input-field labels, and available options aloud. It explains what each field requires and allows users to make their own choices.

**Guidly guides. The user decides.**

### 3. Read This Page
Summarizes the current webpage into 3–4 sentences and reads the summary aloud, helping users understand important information without having to navigate through the entire page.

### 4. Suspicious-Link Warning
Identifies common warning signs in website addresses, including:
- Unencrypted HTTP connections.
- Look-alike domain names.
- Number-only addresses.
- Shortened URLs.

Displays a warning when these signs are detected. This is a basic warning system, not a complete security scan or guarantee that a website is safe.

### 5. Multilingual Support
Supports seven languages:
- English
- Hindi
- Tamil
- Spanish
- French
- Arabic
- Portuguese

### 6. Customizable Voice and Accessibility Settings
- Female and male voice options.
- Slow, normal, and fast speech speeds.
- Adjustable text size.
- Theme customization.
- Preferred language and voice settings.

## 🔒 Privacy

Guidly is designed with user privacy in mind.

- Password, card-number, and CVV fields are excluded from the information sent to the AI.
- What users type into form fields is never sent to the server.
- The extension sends the webpage address (without its query string), button and field labels, nearby question text, and the user's goal to its local server.
- The local server forwards this contextual information to Google Gemini for generating guidance.
- No information is stored on the server.
- User preferences, including language, voice, speed, text size, and theme, are saved locally in the browser.

**Voice technology:** Microsoft Edge online neural voices are used, with Google's voice service as a backup.

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| JavaScript | Extension functionality |
| Chrome Extension Manifest V3 | Browser extension framework |
| HTML & CSS | Interface and styling |
| Web Speech API | Voice interaction |
| Python | Backend development |
| FastAPI | Local server |
| Google Gemini API | AI-powered guidance |
| edge-tts | Text-to-speech |
| gTTS | Alternative speech generation |
| Atkinson Hyperlegible | Accessibility-focused typography |

**AI Development Tools:**
- Claude (Anthropic)
- Google Gemini

## 🚀 Installation and Setup

### Prerequisites
- Google Chrome
- Python 3
- Google Gemini API key
- Internet connection

### Step 1: Clone the Repository

Download or clone the Guidly repository to your computer.

### Step 2: Install Dependencies

Open a terminal inside the server folder and run:

```bash
pip install -r requirements.txt
```

### Step 3: Configure the Gemini API Key

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/).
2. Create or open the `.env` file inside the `server` folder.
3. Add your API key:

```env
GEMINI_API_KEY=your_api_key_here
```

### Step 4: Start the Backend Server

From the server folder, run:

```bash
python -m uvicorn app:app --port 8000
```

Keep the server running while using Guidly.

### Step 5: Load the Chrome Extension

1. Open Chrome.
2. Navigate to `chrome://extensions`.
3. Enable Developer Mode.
4. Click **Load unpacked**.
5. Select the extension folder from the downloaded repository.

### Step 6: Get Started

A welcome window will appear, allowing you to select your preferred language, voice, and speech speed.

Open `demo-site/index.html` in Chrome and click **Help me** to experience Guidly.

## 🧪 Demo Website

Guidly includes a fictional electricity bill-payment portal called **Brightgrid Power** for testing and demonstration.

The demo allows users to experience the step-by-step guidance and form-navigation features.

**Note:** This is a demonstration environment. No actual payments are processed.

## 🌍 Project Vision

Guidly aims to make essential online services more accessible by helping people understand digital processes and complete tasks with greater confidence and independence.

Rather than taking control away from users, Guidly provides clear instructions while keeping every decision and action in their hands.

---

**Guidly – Your Digital Guide. One step at a time.**