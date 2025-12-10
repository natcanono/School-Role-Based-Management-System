import { useState, useEffect, useRef } from 'react'

export default function ChatBot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Hi! I'm your Syncademy AI Assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const quickQuestions = [
    'How do I submit assignments?',
    "What's the grading system?",
    'How to contact teachers?',
    "Where's the library?",
  ]

  const generateResponse = async (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    // Knowledge base for common questions
    const responses = {
      submit: {
        keywords: ['submit', 'assignment', 'how', 'upload'],
        response:
          '📤 To submit assignments:\n1. Go to your course page\n2. Click "Submit Assignment"\n3. Upload your file (PDF, Word, or Image)\n4. Click "Submit"\n5. You\'ll receive a confirmation email\n\nMake sure to submit before the deadline!',
      },
      grades: {
        keywords: ['grade', 'grading', 'system', 'marks'],
        response:
          '📊 Grading System:\n• A: 90-100%\n• B: 80-89%\n• C: 70-79%\n• D: 60-69%\n• F: Below 60%\n\nGrades are calculated based on:\n- Assignments: 30%\n- Quizzes: 20%\n- Midterm: 20%\n- Final Exam: 30%',
      },
      contact: {
        keywords: ['contact', 'teacher', 'professor', 'email', 'reach'],
        response:
          "👨‍🏫 Contacting Teachers:\n1. Use the 'Message' feature in your course\n2. Email them during office hours\n3. Schedule an appointment via the portal\n4. Join live office hours (check schedule)\n\nResponse time: Usually within 24 hours",
      },
      library: {
        keywords: ['library', 'location', 'where', 'find'],
        response:
          '📚 Library Information:\n📍 Location: Building B, 3rd Floor\n⏰ Hours: 8 AM - 8 PM (Mon-Fri), 10 AM - 6 PM (Sat-Sun)\n📞 Phone: (555) 123-4567\n💻 Resources: 50,000+ books, Online database access, Study rooms\n\nYou can reserve study rooms online!',
      },
      help: {
        keywords: ['help', 'can you', 'what can', 'assist'],
        response:
          "🤖 I can help you with:\n✅ Assignment submission\n✅ Grading system\n✅ Teacher contact info\n✅ Library services\n✅ School policies\n✅ Schedule planning\n✅ Attendance rules\n\nJust ask me anything about your academic life!",
      },
      policy: {
        keywords: ['policy', 'policies', 'rules', 'attendance', 'conduct'],
        response:
          '📋 School Policies:\n\n🎯 Attendance:\n- Minimum 75% attendance required\n- Absences must be reported 24 hours before\n\n📖 Academic Integrity:\n- No plagiarism\n- Proper citations required\n- Cheating results in disciplinary action\n\n👥 Code of Conduct:\n- Respect all community members\n- Professional communication\n- Report misconduct to administration',
      },
    }

    // Check which response matches the user message
    for (const [key, value] of Object.entries(responses)) {
      if (value.keywords.some((keyword) => lowerMessage.includes(keyword))) {
        return value.response
      }
    }

    // Default response for unmatched questions
    return "😊 That's a great question! While I don't have specific information about that topic, I can help with:\n- Assignment submissions\n- Grading system\n- Teacher contact information\n- Library services\n- School policies\n\nFeel free to ask about any of these topics, or contact your teacher for more specialized help!"
  }

  const handleSendMessage = async (messageText = input) => {
    if (!messageText.trim()) return

    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, newUserMessage])
    setInput('')
    setLoading(true)

    // Simulate slight delay for bot response
    setTimeout(async () => {
      const botResponse = await generateResponse(messageText)

      const newBotMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, newBotMessage])
      setLoading(false)
    }, 500)
  }

  const handleQuickQuestion = (question) => {
    handleSendMessage(question)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">🤖 AI Chatbot Assistant</h1>
        <p className="text-slate-600">Get instant help with your questions and concerns</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-96 md:h-[500px]">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-linear-to-b from-slate-50 to-white">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`rounded-xl px-4 py-3 max-w-xs md:max-w-md whitespace-pre-wrap ${
                    message.sender === 'user'
                      ? 'bg-red-900 text-white rounded-tr-none'
                      : 'bg-blue-100 text-slate-800 rounded-tl-none'
                  }`}
                >
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-blue-100 rounded-xl rounded-tl-none px-4 py-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-200 p-4 bg-white">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !loading) {
                    handleSendMessage()
                  }
                }}
                disabled={loading}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-900 disabled:bg-slate-100 disabled:cursor-not-allowed"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-linear-to-r from-red-900 to-red-700 text-white rounded-lg hover:shadow-lg transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Quick Questions */}
        <div className="mt-8">
          <h3 className="font-bold text-slate-800 mb-4">❓ Quick Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question)}
                disabled={loading}
                className="p-3 bg-white rounded-lg border border-slate-200 hover:border-red-900 hover:shadow-md transition text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
