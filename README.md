# 🌸 Caption Bloom – AI-Powered Caption Generator

**Turn your moments into beautiful words!**

Caption Bloom is an AI-powered web application that helps users generate creative, engaging, and personalized social media captions using Generative AI. It allows users to customize captions based on their content, preferred platform, language, and writing style.

## 🚀 Project Overview

Creating engaging captions for social media posts can sometimes be challenging and time-consuming. Caption Bloom simplifies this process by using Google's Gemini API to generate captions based on user preferences.

Users can describe their posts or upload pictures, select their desired caption style, and generate multiple caption suggestions within seconds.

## ✨ Features

- **AI-Powered Caption Generation:** Generate creative captions using Gemini AI.
- **Image Upload:** Upload pictures or drag and drop images.
- **Multiple Platforms:** Customize captions for platforms such as Instagram.
- **Language Selection:** Generate captions in the preferred language.
- **Multiple Caption Styles:** Choose from different writing styles such as Cute, Funny, Aesthetic, Motivational, and Professional.
- **Custom Caption Quantity:** Generate multiple caption suggestions at once.
- **Emojis and Hashtags:** Optionally include emojis and relevant hashtags.
- **My Favourites:** Save and access favourite captions.
- **User-Friendly Interface:** Simple and interactive design with a pink and purple theme.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactions |
| Python | Backend development |
| FastAPI | REST API development |
| Google Gemini API | AI-powered caption generation |
| Google GenAI SDK | Gemini API integration |
| python-dotenv | Environment variable management |
| Git & GitHub | Version control |

## 🔄 Application Workflow

1. The user enters a description or uploads a picture.
2. The user selects the social media platform and preferred language.
3. The user chooses a caption style and the number of captions.
4. The user optionally enables emojis and hashtags.
5. The frontend sends the user's preferences to the FastAPI backend.
6. The backend prepares a structured prompt.
7. The prompt is sent to the Gemini API.
8. Gemini generates captions based on the provided instructions.
9. The backend returns the generated captions to the frontend.
10. The user can view and save favourite captions.

## 🏗️ System Architecture

```text
          USER
           |
           v
    FRONTEND (HTML, CSS, JS)
           |
           v
       API REQUEST
           |
           v
    FASTAPI BACKEND
           |
           v
     PROMPT CREATION
           |
           v
      GEMINI API
           |
           v
   AI-GENERATED CAPTIONS
           |
           v
    FASTAPI RESPONSE
           |
           v
    FRONTEND DISPLAY
           |
           v
     SAVE FAVOURITES
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Caption-Bloom
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

Activate it:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

**Important:** Never upload your `.env` file or expose your API key on GitHub.

### 5. Run the Application

Start the FastAPI backend using your application's entry-point:

```bash
uvicorn main:app --reload
```

Replace `main:app` if your backend filename or FastAPI instance name is different.

Open the local frontend URL configured in your project to use Caption Bloom.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Integrating Generative AI into a web application.
- Working with Google's Gemini API.
- Understanding prompt engineering.
- Developing backend services using FastAPI.
- Connecting frontend and backend through REST APIs.
- Handling user inputs and customizing AI-generated responses.
- Managing API credentials using environment variables.
- Building interactive and user-friendly web interfaces.

## 🔮 Future Enhancements

- Improve image-based caption generation through visual understanding.
- Add more social media platform options.
- Support additional languages.
- Introduce personalized caption recommendations.
- Improve caption history and management.
- Deploy the application for public access.

## 👩‍💻 Developed By

**Bhuvaneswaree P**

B.Tech – Computer Science and Engineering (Artificial Intelligence)

GitHub: [bhuvanareddypulivendla](https://github.com/bhuvanareddypulivendla)

---

⭐ If you find this project interesting, consider giving it a star!

**Caption Bloom – Turn your moments into beautiful words! 🌸**
