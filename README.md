# Python AI Tutor

A comprehensive AI-powered virtual tutor designed to help students learn Python programming in multiple languages. This application provides an interactive learning experience with a modern, professional interface.

## 🎯 Overview

The Python AI Tutor is a Flask-based web application that uses OpenAI's GPT models and LangChain to provide personalized Python programming instruction. It supports 6 Indian languages and offers a rich set of learning tools and features.

## ✨ Features

### 🐍 Core Functionality
- **Multi-language Support**: Learn Python in English, Hindi, Kannada, Telugu, Tamil, and Marathi
- **AI-Powered Responses**: Intelligent answers based on Python programming content
- **Interactive Chat Interface**: Modern, responsive chat UI with real-time responses
- **Learning Tools**: Built-in tools for summaries, examples, quizzes, and concept explanations

### 🎨 User Interface
- **Professional Design**: Clean, modern interface with smooth animations
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Feedback**: Typing indicators and smooth scrolling
- **Progress Tracking**: Monitor learning sessions and questions asked

### 🛠️ Learning Tools
- **Topic Summary**: Get concise overviews of Python concepts
- **Code Examples**: Request practical Python code examples
- **Practice Quiz**: Generate interactive programming quizzes
- **Concept Explanation**: Detailed explanations of programming concepts

## 🏗️ Architecture

### Backend (Flask)
```
app.py
├── PDF Processing (PyPDFLoader)
├── Vector Database (FAISS)
├── AI Integration (OpenAI + LangChain)
├── Multi-language Support
└── RESTful API Endpoints
```

### Frontend
```
templates/
├── index.html (Main Interface)
static/
├── css/chatbot.css (Styling)
└── js/chatbot.js (Interactivity)
```

### Data Storage
```
pdfs/
├── python.pdf (Python Programming Content)
vector_db/
├── index.faiss (Vector Database)
└── index.pkl (Metadata)
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8+
- OpenAI API Key
- Internet connection for API calls

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd chatbot_mvp-main
```

### Step 2: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 3: Environment Setup
Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Step 4: Prepare Content
1. Place your `python.pdf` file in the `pdfs/` directory
2. Ensure the PDF contains Python programming content

### Step 5: Run the Application
```bash
python app.py
```

The application will be available at `http://localhost:5000`

## 📁 Project Structure

```
chatbot_mvp-main/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # This documentation
├── .env                  # Environment variables (create this)
├── pdfs/
│   └── python.pdf        # Python programming content
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── css/
│   │   └── chatbot.css   # Application styling
│   └── js/
│       └── chatbot.js    # Frontend functionality
└── vector_db/            # Generated vector database
    ├── index.faiss
    └── index.pkl
```

## 🔧 Configuration

### PDF Configuration
The application is configured to use `python.pdf` for all supported languages:

```python
PDF_PATHS = {
    "English": ["pdfs/python.pdf"],
    "Hindi": ["pdfs/python.pdf"],
    "Kannada": ["pdfs/python.pdf"],
    "Telugu": ["pdfs/python.pdf"],
    "Tamil": ["pdfs/python.pdf"],
    "Marathi": ["pdfs/python.pdf"],
}
```

### Vector Database Settings
- **Chunk Size**: 500 characters
- **Chunk Overlap**: 50 characters
- **Embedding Model**: OpenAI Embeddings
- **Vector Store**: FAISS

### AI Response Settings
- **Model**: GPT-4o-mini
- **Temperature**: 0.7
- **Response Style**: Brief (2-3 sentences)
- **Formatting**: Supports **bold** text

## 🎮 Usage Guide

### Getting Started
1. **Select Language**: Choose your preferred language from the dropdown
2. **Start Learning**: The interface will welcome you and show available features
3. **Ask Questions**: Type your Python programming questions in the chat
4. **Use Tools**: Utilize the sidebar tools for different learning activities

### Available Commands
- **Direct Questions**: Ask about any Python concept
- **Quick Suggestions**: Use the suggestion buttons for common topics
- **Learning Tools**: Click sidebar tools for specialized help

### Keyboard Shortcuts
- `Ctrl/Cmd + K`: Focus on input field
- `Enter`: Send message
- `Escape`: Clear input field

## 🔌 API Endpoints

### Health Check
```
GET /health
Response: {"status": "healthy", "message": "Python AI Tutor is running"}
```

### Chat Endpoint
```
POST /chat
Content-Type: application/json
Body: {"language": "English", "question": "What is Python?"}
Response: {"answer": "Python is a programming language..."}
```

## 🎨 UI Components

### Header Section
- **Logo**: Python branding with graduation cap icon
- **Title**: "Python AI Tutor"
- **Language Selector**: Dropdown for 6 supported languages

### Main Chat Area
- **Chat Header**: Shows current language and status
- **Messages**: User and bot message bubbles
- **Input Section**: Text input with send button and suggestions

### Sidebar Tools
- **Programming Tools**: Quick access to learning features
- **Progress Stats**: Track questions asked and sessions
- **Learning Tips**: Helpful programming advice

## 🛠️ Development

### Adding New Languages
1. Add language to `PDF_PATHS` in `app.py`
2. Add language option to HTML dropdown
3. Update language-specific content if needed

### Modifying Response Style
Edit the `get_instruction_prompt()` function in `app.py` to change response behavior.

### Customizing UI
- **Styling**: Modify `static/css/chatbot.css`
- **Functionality**: Update `static/js/chatbot.js`
- **Layout**: Edit `templates/index.html`

## 🔍 Troubleshooting

### Common Issues

#### PDF Not Loading
- **Symptom**: "Unable to load Python programming documents"
- **Solution**: 
  1. Ensure `python.pdf` exists in `pdfs/` directory
  2. Check PDF is not corrupted or password-protected
  3. Delete `vector_db/` folder and restart

#### Vector Database Issues
- **Symptom**: Old content appearing in responses
- **Solution**: Delete `vector_db/` folder to force regeneration

#### API Errors
- **Symptom**: "Error while processing your request"
- **Solution**: 
  1. Check OpenAI API key is valid
  2. Verify internet connection
  3. Check API usage limits

#### UI Not Loading
- **Symptom**: Blank page or styling issues
- **Solution**: 
  1. Check all static files are present
  2. Clear browser cache
  3. Verify Flask is serving static files

### Debug Mode
Enable debug logging by setting:
```python
logging.basicConfig(level=logging.DEBUG)
```

## 📊 Performance

### Optimization Tips
- **Vector DB**: Regenerate only when PDF content changes
- **Caching**: Consider implementing response caching
- **CDN**: Use CDN for static assets in production

### Scalability
- **Load Balancing**: Use multiple Flask instances
- **Database**: Consider external vector database for large datasets
- **Caching**: Implement Redis for session management

## 🔒 Security Considerations

### API Security
- **Rate Limiting**: Implement request rate limiting
- **Input Validation**: Sanitize user inputs
- **CORS**: Configure Cross-Origin Resource Sharing

### Data Privacy
- **Session Management**: Implement secure session handling
- **Logging**: Avoid logging sensitive user data
- **HTTPS**: Use HTTPS in production

## 🚀 Deployment

### Local Development
```bash
python app.py
```

### Production Deployment
1. **WSGI Server**: Use Gunicorn or uWSGI
2. **Reverse Proxy**: Configure Nginx
3. **Environment**: Set production environment variables
4. **SSL**: Enable HTTPS with SSL certificates

### Docker Deployment
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["python", "app.py"]
```

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- Follow PEP 8 for Python code
- Use meaningful variable names
- Add comments for complex logic
- Include docstrings for functions

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **OpenAI**: For providing the GPT models
- **LangChain**: For the AI framework
- **FAISS**: For vector similarity search
- **Flask**: For the web framework
- **Font Awesome**: For the icons

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the documentation

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Maintainer**: Python AI Tutor Team 