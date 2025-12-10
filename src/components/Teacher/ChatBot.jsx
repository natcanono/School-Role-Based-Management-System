import { useState, useEffect, useRef } from 'react'

export default function TeacherChatBot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Hi! I'm your Syncademy AI Assistant for Teachers. I can help with lesson planning, grading assistance, student feedback, and more. How can I help you today?",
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
    'How to create a lesson plan?',
    'Tips for grading assignments',
    'How to manage classroom behavior?',
    'Student engagement strategies',
  ]

  const generateResponse = async (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    // Knowledge base for teacher-specific questions
    const responses = {
      lessonPlan: {
        keywords: ['lesson plan', 'lesson', 'planning', 'create', 'prepare', 'curriculum'],
        response:
          "📚 Lesson Planning Guide:\n\n1. Define Learning Objectives\n   - What should students learn?\n   - Use SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound)\n\n2. Choose Teaching Methods\n   - Lectures, discussions, group work, hands-on activities\n   - Mix active and passive learning\n\n3. Plan Materials & Resources\n   - Textbooks, videos, worksheets, technology\n   - Prepare handouts in advance\n\n4. Structure the Lesson\n   - Introduction (5 min)\n   - Main content (20-30 min)\n   - Activities (15-20 min)\n   - Summary & assessment (5-10 min)\n\n5. Assessment Strategy\n   - Formative assessments (quizzes, discussions)\n   - Summative assessments (tests, projects)\n\nTip: Allow flexibility for student questions and pace adjustments!",
      },
      grading: {
        keywords: ['grade', 'grading', 'assessment', 'marks', 'evaluation', 'rubric'],
        response:
          "✅ Effective Grading Tips:\n\n1. Use Clear Rubrics\n   - Define criteria for each grade level\n   - Share rubrics with students before assignments\n   - Be consistent in evaluation\n\n2. Provide Meaningful Feedback\n   - Point out strengths AND areas for improvement\n   - Use specific examples\n   - Include suggestions for next steps\n\n3. Grading Distribution\n   - Participation: 10-15%\n   - Assignments: 25-30%\n   - Quizzes: 15-20%\n   - Midterm: 20-25%\n   - Final Exam: 20-25%\n\n4. Timely Feedback\n   - Grade within 5-7 days\n   - Use digital tools for faster feedback\n   - Hold office hours to discuss grades\n\n5. Be Fair & Consistent\n   - Apply standards equally to all students\n   - Document grading decisions\n   - Keep records for accountability\n\nTip: Balance summative and formative assessments!",
      },
      behavior: {
        keywords: ['behavior', 'classroom', 'manage', 'discipline', 'student', 'conduct', 'disrupt'],
        response:
          "🎯 Classroom Management Strategies:\n\n1. Establish Clear Expectations\n   - Set rules at the beginning\n   - Make consequences consistent\n   - Model the behavior you expect\n\n2. Create a Positive Environment\n   - Learn student names\n   - Show genuine interest\n   - Celebrate successes\n   - Use positive reinforcement\n\n3. Address Misbehavior Early\n   - Use private conversations first\n   - Listen to student perspectives\n   - Develop behavior contracts if needed\n\n4. Build Relationships\n   - Know your students personally\n   - Show respect and fairness\n   - Be approachable and understanding\n   - Follow through on promises\n\n5. Use Proactive Strategies\n   - Keep lessons engaging\n   - Vary teaching methods\n   - Give clear instructions\n   - Monitor the classroom constantly\n\nTip: Prevention is better than intervention!",
      },
      engagement: {
        keywords: ['engagement', 'engaged', 'interest', 'motivat', 'participation', 'active', 'involve'],
        response:
          "🚀 Student Engagement Strategies:\n\n1. Make Content Relevant\n   - Connect to real-world examples\n   - Show why it matters\n   - Use current events\n   - Relate to student interests\n\n2. Interactive Learning\n   - Think-pair-share activities\n   - Group discussions\n   - Hands-on experiments\n   - Case studies and role-plays\n\n3. Use Technology\n   - Educational videos and animations\n   - Digital polls and quizzes\n   - Online collaboration tools\n   - Gamification elements\n\n4. Encourage Participation\n   - Ask open-ended questions\n   - Wait for responses (3-5 seconds)\n   - Validate all contributions\n   - Use think-time before calling on students\n\n5. Provide Choice\n   - Let students choose assignments\n   - Offer different ways to demonstrate learning\n   - Allow voice in classroom decisions\n   - Respect different learning styles\n\n6. Build Community\n   - Create safe space for questions\n   - Celebrate diverse perspectives\n   - Foster peer collaboration\n   - Show genuine enthusiasm\n\nTip: Students engage more when they feel valued and included!",
      },
      feedback: {
        keywords: ['feedback', 'comment', 'respond', 'communicate', 'parent', 'contact'],
        response:
          "💬 Providing Effective Feedback:\n\n1. Be Specific\n   - Instead of: \"Good work\"\n   - Try: \"Your analysis of the main character's motivation is insightful and well-supported with textual evidence.\"\n\n2. Constructive Feedback Formula\n   - Start with a positive observation\n   - Identify area for improvement\n   - Provide specific suggestion\n   - End with encouragement\n\n3. Timing & Medium\n   - Provide timely feedback (within a week)\n   - Use multiple channels: written, verbal, email\n   - One-on-one for sensitive topics\n   - Group feedback for common issues\n\n4. Student-Parent Communication\n   - Schedule regular check-ins\n   - Share both progress and concerns\n   - Use positive language\n   - Offer solutions and support\n\n5. Document Everything\n   - Keep records of feedback given\n   - Note student progress over time\n   - Use data to inform instruction\n\nTip: Feedback works best when it's specific, actionable, and encouraging!",
      },
      help: {
        keywords: ['help', 'can you', 'what can', 'assist', 'support'],
        response:
          "🤖 I'm here to help with:\n✅ Lesson planning and curriculum design\n✅ Grading strategies and rubrics\n✅ Classroom management techniques\n✅ Student engagement ideas\n✅ Feedback and communication\n✅ Assessment strategies\n✅ Differentiation techniques\n✅ Technology integration\n✅ Stress management\n✅ Professional development\n\nJust ask me about any teaching challenge!",
      },
      assessment: {
        keywords: ['assessment', 'test', 'quiz', 'exam', 'check understanding', 'formative'],
        response:
          "📋 Assessment Best Practices:\n\n1. Formative Assessments (During Learning)\n   - Quick checks: thumbs up/down, exit tickets\n   - Quizzes and mini-tests\n   - Observations and questioning\n   - Group discussions\n\n2. Summative Assessments (After Learning)\n   - Unit tests and exams\n   - Projects and presentations\n   - Research papers\n   - Portfolios\n\n3. Design Effective Assessments\n   - Align with learning objectives\n   - Use clear, unambiguous language\n   - Include variety (multiple choice, essay, practical)\n   - Ensure fairness and accessibility\n\n4. Analyze Results\n   - Identify patterns of understanding\n   - Adjust instruction based on data\n   - Group students for targeted support\n   - Celebrate progress\n\nTip: Use assessment to improve learning, not just to assign grades!",
      },
      differentiation: {
        keywords: ['differentiat', 'different learning', 'diverse learners', 'adapt', 'modify', 'accommodat'],
        response:
          "🎨 Differentiation Strategies:\n\n1. By Content\n   - Offer different reading materials\n   - Vary depth and complexity\n   - Adjust pacing\n\n2. By Process\n   - Different activities for different learning styles\n   - Independent vs. group work\n   - Hands-on vs. abstract\n\n3. By Product\n   - Multiple ways to show learning\n   - Choice in assignments\n   - Different assessment formats\n   - Projects vs. tests\n\n4. By Environment\n   - Flexible seating arrangements\n   - Quiet vs. collaborative spaces\n   - Technology tools\n   - Classroom organization\n\n5. Implementation Tips\n   - Know your students' abilities\n   - Use pre-assessment data\n   - Offer choice when possible\n   - Provide support for struggling students\n   - Challenge advanced learners\n\nTip: Differentiation meets students where they are!",
      },
    }

    // Check which response matches the user message
    for (const [key, value] of Object.entries(responses)) {
      if (value.keywords.some((keyword) => lowerMessage.includes(keyword))) {
        return value.response
      }
    }

    // Default response for unmatched questions
    return "😊 That's a great question! While I may not have specific information about that topic, I can help with:\n- Lesson planning and curriculum design\n- Grading strategies\n- Classroom management\n- Student engagement\n- Assessment strategies\n- Differentiation\n\nFeel free to ask about any of these teaching topics, or feel free to ask for more general teaching advice!"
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
        <h1 className="text-4xl font-bold text-slate-800 mb-2">🤖 AI Assistant</h1>
        <p className="text-slate-600">Get help with lesson planning, grading, and classroom management</p>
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
