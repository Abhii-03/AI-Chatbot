// Get DOM elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');

// Initialize chat with welcome message
window.addEventListener('DOMContentLoaded', () => {
    addBotMessage("Hi! I'm your AI assistant. Ask me about pricing, services, hours, or location!");
});

// Event listeners for sending messages
sendButton.addEventListener('click', handleUserMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleUserMessage();
    }
});

// Handle user message submission
function handleUserMessage() {
    const message = userInput.value.trim();
    
    if (message === '') return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Clear input field
    userInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Process message and get bot response
    setTimeout(() => {
        hideTypingIndicator();
        const response = getBotResponse(message);
        addBotMessage(response);
    }, 1000);
}

// Add user message to chat (right aligned)
function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = message;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    scrollToBottom();
}

// Add bot message to chat (left aligned)
function addBotMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = message;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    scrollToBottom();
}

// Simple logic engine - keyword-based responses
function getBotResponse(userMessage) {
    // Convert to lowercase for case-insensitive matching
    const message = userMessage.toLowerCase();
    
    // Check for keywords and return appropriate responses
    if (message.includes('price') || message.includes('pricing') || message.includes('cost')) {
        return "Our pricing starts at $9.99/month for basic plans, $29.99/month for premium, and $99.99/month for enterprise. All plans include a 14-day free trial!";
    }
    
    if (message.includes('service') || message.includes('what do you do') || message.includes('what can you do')) {
        return "We provide AI-powered chatbot solutions, customer support automation, data analytics, and custom integrations. How can I help you today?";
    }
    
    if (message.includes('hour') || message.includes('time') || message.includes('open') || message.includes('available')) {
        return "We're available 24/7! Our support team responds to inquiries within 2 hours during business days and 4 hours on weekends.";
    }
    
    if (message.includes('location') || message.includes('where') || message.includes('address')) {
        return "We're a global company with headquarters in San Francisco, CA. We also have offices in London, Tokyo, and Sydney. Remote support is available worldwide!";
    }
    
    if (message.includes('contact') || message.includes('email') || message.includes('phone')) {
        return "You can reach us at support@aichatbot.com or call us at 1-800-AI-CHAT. We'd love to hear from you!";
    }
    
    if (message.includes('help') || message.includes('support')) {
        return "I'm here to help! You can ask me about:\n• Pricing and plans\n• Our services\n• Business hours\n• Contact information\n• Location and offices\n\nWhat would you like to know?";
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return "Hello! How can I assist you today?";
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
        return "You're welcome! Is there anything else I can help you with?";
    }
    
    if (message.includes('bye') || message.includes('goodbye')) {
        return "Goodbye! Have a great day! Feel free to come back if you need anything.";
    }
    
    // Default response if no keywords match
    return "I'm not sure I understand. Could you please rephrase your question? You can ask me about pricing, services, hours, location, or contact information.";
}

// Show typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typingIndicator';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';
    
    contentDiv.appendChild(typingIndicator);
    typingDiv.appendChild(contentDiv);
    chatMessages.appendChild(typingDiv);
    
    scrollToBottom();
}

// Hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Scroll chat to bottom
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
