
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Loader2, Sparkles } from 'lucide-react';

const InteractiveDemo: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTestDrive = async () => {
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are Dr. Lumina, a highly professional academic tutor. Explain the following concept clearly, professionally, and insightfully as if you were tutoring a bright university student: ${input}`,
        config: {
          systemInstruction: "Format your response with professional headings, clear bullet points where needed, and a final 'Insight' section. Keep the tone formal yet encouraging.",
          temperature: 0.7,
        }
      });
      setResponse(result.text || 'I apologize, I could not generate a response at this time.');
    } catch (error) {
      console.error(error);
      setResponse('An error occurred while connecting to the AI brain. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="demo" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-indigo-600 p-8 text-white flex flex-col justify-center">
            <div className="mb-8">
              <Sparkles className="w-10 h-10 mb-4 opacity-80" />
              <h3 className="serif text-3xl mb-4">Live Test Drive</h3>
              <p className="text-indigo-100 text-sm leading-relaxed">
                Experience the precision of Lumina AI. Ask about a complex concept—Quantum Entanglement, Monetarist Theory, or Protein Folding.
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-indigo-700/50 p-4 rounded-xl text-xs border border-indigo-400/20">
                "Our AI models are optimized for factual accuracy and pedagogical clarity."
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3 p-8 md:p-12 bg-slate-50 flex flex-col">
            <div className="flex-grow mb-6 max-h-[400px] overflow-y-auto custom-scrollbar">
              {response ? (
                <div className="prose prose-sm max-w-none text-slate-800 animate-in fade-in slide-in-from-bottom-2 duration-700">
                  <div className="whitespace-pre-wrap">{response}</div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 py-20">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center">
                    <Send className="w-6 h-6 opacity-30" />
                  </div>
                  <p className="text-sm">Enter a topic below to begin your consultation.</p>
                </div>
              )}
            </div>

            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTestDrive()}
                placeholder="Ask about anything... (e.g., 'Explain the Second Law of Thermodynamics')"
                className="w-full pl-6 pr-32 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all shadow-sm"
              />
              <button 
                onClick={handleTestDrive}
                disabled={isLoading}
                className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-lg shadow-indigo-100"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Consult'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;
