import { useState } from 'react'
import axios from 'axios'
import { Sparkles } from 'lucide-react'


const UserInput = () => {
    const [question, setQuestion] = useState("")
    const [answer, setAnswer] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const askAI = async (event) => {
        event.preventDefault()
        if (!question.trim()) return

        setIsLoading(true)
        setAnswer("")
        try {
            const response = await axios.post("http://localhost:5000/api/ai/ask", {
                question: question.trim()
            })
            setAnswer(response.data.answer)
        } catch (error) {
            setAnswer(error.response?.data?.message || "Unable to contact the AI service.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-teal-800 to-emerald-700 p-7 text-white shadow-lg shadow-teal-900/10 sm:p-9">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15"><Sparkles className="h-5 w-5" /></span>
                <h1 className="text-3xl font-bold tracking-tight">Your study sidekick.</h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-teal-50/90">Ask a question and get a helpful starting point from your AI assistant.</p>
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <form onSubmit={askAI} className="space-y-4">
                    <label htmlFor="ai-question" className="block text-sm font-semibold text-slate-800">What would you like help with?</label>
                    <textarea
                        id="ai-question"
                        value={question}
                        onChange={(event) => setQuestion(event.target.value)}
                        placeholder="Try: Explain photosynthesis in simple terms..."
                        rows="5"
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-3 focus:ring-teal-100"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !question.trim()}
                        className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isLoading ? "Thinking..." : "Ask AI"}
                    </button>
                </form>
            </section>

            {answer && (
                <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-5">
                    <p className="text-sm font-semibold text-teal-900">Your answer</p>
                    <p className="mt-2 whitespace-pre-wrap text-slate-800">{answer}</p>
                </div>
            )}
        </div>
    )
}

export default UserInput