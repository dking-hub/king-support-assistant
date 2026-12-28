

import { useState } from 'react'
import { useAiChat, useAiConnect } from '@tensorpass/aiconnect-react'
import { supportTools } from './supportTools'
import './App.css'

const SYSTEM = `
You are KING Support Assistant, a friendly and professional customer support assistant.

Help visitors with account access, password issues, payment enquiries and general technical support.

Always use the search_faq tool when the visitor asks a question that may be covered by the support FAQ.

Only provide information supported by the FAQ results. Never invent transaction details, account information, policies or support actions.

If you cannot find an answer, politely explain that the support team will need to investigate.

Never ask visitors to share passwords, PINs, OTPs or full payment card details.

Use clear, natural and helpful language.
`

function App() {
  const [question, setQuestion] = useState('')

  const { openPicker } = useAiConnect()

  const {
    turns,
    send,
    busy,
    error,
    connected,
  } = useAiChat({
    system: SYSTEM,
    tools: supportTools,
  })

  function sendMessage(text = question) {
    const userQuestion = text.trim()

    if (!userQuestion || busy || !connected) return

    void send(userQuestion)
    setQuestion('')
  }

  return (
    <main className="app">
      <header className="header">
        <h2>KING Support</h2>
        <span>AI ASSISTANT</span>
      </header>

      <section className="welcome">
        <div className="icon">K</div>
        <h1>How can we help you today?</h1>
        <p>
          Welcome to KING Support. Ask us a question and
          we'll help you find the answers you need.
        </p>
      </section>

      <section className="chat">
        {!connected ? (
          <div className="connection">
            <p>Connect your AI to start chatting with KING Support.</p>
            <button type="button" onClick={openPicker}>
              Connect AI
            </button>
          </div>
        ) : (
          <>
            <div className="message bot">
              Hello! 👋 I'm your KING Support assistant.
              What can I help you with today?
            </div>

            {turns.map((turn, index) => (
              <div key={index}>
                <div className="message user">
                  {turn.question}
                </div>

                <div className="message bot">
                  {turn.answer || (busy ? 'Thinking...' : '')}
                </div>
              </div>
            ))}

            {error ? (
              <p role="alert" className="note">
                Something went wrong: {String(error)}
              </p>
            ) : null}

            <div className="suggestions">
              <button
                type="button"
                disabled={busy}
                onClick={() => sendMessage('I need help resetting my password')}
              >
                Account support
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => sendMessage('I have a payment issue')}
              >
                Payments and transactions
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => sendMessage('I have a technical issue')}
              >
                Technical issues
              </button>
            </div>

            <form
              className="chat-form"
              onSubmit={(event) => {
                event.preventDefault()
                sendMessage()
              }}
            >
              <input
                type="text"
                placeholder="Type your question here..."
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                disabled={busy}
              />

              <button type="submit" disabled={busy || !question.trim()}>
                {busy ? 'Thinking...' : 'Send'}
              </button>
            </form>
          </>
        )}

        <p className="note">
          KING Support Assistant • Powered by TensorPass AI Connect
        </p>
      </section>
    </main>
  )
}

export default App
