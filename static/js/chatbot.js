let selectedLanguage = "";
let questionsAsked = 0;
let isTyping = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
});

function languageChosen() {
    const lang = document.getElementById("languageSelect").value;
    if (lang) {
        selectedLanguage = lang;
        document.getElementById("inputSection").style.display = "block";
        
        // Update header information
        document.getElementById("currentLanguage").textContent = `Python Learning in ${lang}`;
        document.getElementById("languageStatus").textContent = `Ready to help you learn Python programming! Ask me anything about coding.`;
        
        // Clear previous messages and show welcome
        const chatMessages = document.getElementById("chatMessages");
        chatMessages.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-content">
                    <div class="welcome-icon">
                        <i class="fa-brands fa-python"></i>
                    </div>
                    <h3>Welcome to Python Learning!</h3>
                    <p>I'm your AI programming tutor ready to help you master Python. From variables to advanced concepts, I'm here to guide your coding journey. Feel free to ask questions, request code examples, or use the programming tools on the right.</p>
                    <div class="features">
                        <div class="feature">
                            <i class="fa-solid fa-code"></i>
                            <span>Python Programming</span>
                        </div>
                        <div class="feature">
                            <i class="fa-solid fa-language"></i>
                            <span>${lang} Support</span>
                        </div>
                        <div class="feature">
                            <i class="fa-solid fa-book"></i>
                            <span>Comprehensive Learning</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Focus on input
        document.getElementById("userInput").focus();
    }
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim();
    
    if (!message || !selectedLanguage) return;
    
    // Clear input
    input.value = "";
    
    // Add user message
    addMessage(message, 'user');
    
    // Show typing indicator
    showTypingIndicator();
    
    // Send to backend
    fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: message, language: selectedLanguage })
    })
    .then(res => res.json())
    .then(data => {
        hideTypingIndicator();
        addMessage(data.answer, 'bot');
        questionsAsked++;
        updateProgress();
    })
    .catch(error => {
        hideTypingIndicator();
        addMessage("Sorry, I encountered an error while processing your request. Please try again.", 'bot');
        console.error('Error:', error);
    });
}

function addMessage(content, sender) {
    const chatMessages = document.getElementById("chatMessages");
    const messageDiv = document.createElement("div");
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    if (sender === 'bot') {
        messageDiv.innerHTML = formatMessage(content);
    } else {
        messageDiv.textContent = content;
    }
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    if (isTyping) return;
    isTyping = true;
    
    const chatMessages = document.getElementById("chatMessages");
    const typingDiv = document.createElement("div");
    typingDiv.className = "typing-indicator";
    typingDiv.id = "typingIndicator";
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

function hideTypingIndicator() {
    isTyping = false;
    const typingIndicator = document.getElementById("typingIndicator");
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function scrollToBottom() {
    const chatMessages = document.getElementById("chatMessages");
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleKey(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

function updateProgress() {
    document.getElementById("questionsAsked").textContent = questionsAsked;
}

// Programming Tools Functions
function generateSummary() {
    if (!selectedLanguage) {
        alert("Please select a language first!");
        return;
    }
    askQuestion("Can you provide a summary of the main Python programming concepts covered?");
}

function askForExamples() {
    if (!selectedLanguage) {
        alert("Please select a language first!");
        return;
    }
    askQuestion("Can you provide some practical Python code examples to help me understand better?");
}

function createQuiz() {
    if (!selectedLanguage) {
        alert("Please select a language first!");
        return;
    }
    askQuestion("Can you create a Python programming quiz with questions to test my understanding?");
}

function explainConcept() {
    if (!selectedLanguage) {
        alert("Please select a language first!");
        return;
    }
    askQuestion("Can you explain the key Python programming concepts in detail?");
}

function askQuestion(question) {
    if (!selectedLanguage) {
        alert("Please select a language first!");
        return;
    }
    
    // Add the question to input and send
    const input = document.getElementById("userInput");
    input.value = question;
    sendMessage();
}

// Utility Functions
function clearChat() {
    if (confirm("Are you sure you want to clear the chat history?")) {
        const chatMessages = document.getElementById("chatMessages");
        chatMessages.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-content">
                    <div class="welcome-icon">
                        <i class="fa-brands fa-python"></i>
                    </div>
                    <h3>Chat Cleared!</h3>
                    <p>Ready to start a new Python programming session. Ask me anything about coding!</p>
                </div>
            </div>
        `;
        questionsAsked = 0;
        updateProgress();
    }
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// Enhanced message handling with markdown-like formatting
function formatMessage(content) {
    // Simple formatting for better readability
    return content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl/Cmd + K to focus on input
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        document.getElementById("userInput").focus();
    }
    
    // Escape to clear input
    if (event.key === 'Escape') {
        document.getElementById("userInput").value = "";
        document.getElementById("userInput").blur();
    }
});

// Auto-resize input based on content
document.getElementById("userInput").addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});

// Add smooth scrolling
function smoothScrollToBottom() {
    const chatMessages = document.getElementById("chatMessages");
    chatMessages.scrollTo({
        top: chatMessages.scrollHeight,
        behavior: 'smooth'
    });
}

// Enhanced scroll function
function scrollToBottom() {
    setTimeout(smoothScrollToBottom, 100);
}
