import React from 'react';
import Message from './Message';
import InputField from './InputField';

const ChatWindow = ({ 
  messages, 
  isLoading, 
  inputValue, 
  setInputValue, 
  onSendMessage, 
  onStartNewChat 
}) => {
  const scrollToBottom = (element) => {
    if (element) {
      element.scrollTop = element.scrollHeight;
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2><i className="fas fa-robot"></i> RAG Assistant</h2>
        <button onClick={onStartNewChat} className="new-chat-btn">
          <i className="fas fa-plus"></i> New Chat
        </button>
      </div>

      <div className="messages-container" ref={scrollToBottom}>
        {messages.length === 0 ? (
          <div className="welcome-message">
            <h2>Welcome to RAG Assistant!</h2>
            <p>Ask me anything about our policies and procedures.</p>
            <div className="suggestions">
              <button onClick={() => setInputValue('How do I reset my password?')}>
                Password Reset
              </button>
              <button onClick={() => setInputValue('What is your privacy policy?')}>
                Privacy Policy
              </button>
              <button onClick={() => setInputValue('How do I delete my account?')}>
                Account Deletion
              </button>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <Message key={message.id} message={message} />
            ))}
            
            {isLoading && (
              <Message 
                message={{
                  id: 'loading',
                  role: 'assistant',
                  content: '',
                  timestamp: new Date().toLocaleTimeString(),
                  isLoading: true
                }} 
              />
            )}
          </>
        )}
      </div>

      <InputField
        value={inputValue}
        onChange={setInputValue}
        onSendMessage={onSendMessage}
        disabled={isLoading}
      />
    </div>
  );
};

export default ChatWindow;