import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, MessageSquare, BotIcon, User, Sparkles, Loader2, Minimize2, Maximize2 } from 'lucide-react';
import { getAssistantResponse, Message } from '@/lib/aiAssistant';
import { AgriculturalData } from '@/lib/decisionEngine';

interface AIAssistantProps {
    currentData: AgriculturalData;
}

export function AIAssistant({ currentData }: AIAssistantProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: 'Hello! I am your AgriWise AI assistant. How can I help you with your farm management today?',
            timestamp: new Date()
        }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Small delay to simulate "thinking" / NLP processing
            await new Promise(r => setTimeout(r, 800));
            const response = await getAssistantResponse(input, currentData);

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error('AI Assistant Error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Toggle Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl hover:shadow-2xl hover:scale-110 transition-all z-50 flex items-center justify-center group"
                >
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-background animate-pulse" />
                    <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                </button>
            )}

            {/* Chat Windows */}
            {isOpen && (
                <div
                    className={`fixed right-6 bottom-6 w-[350px] sm:w-[400px] z-50 flex flex-col transition-all duration-300 ${isMinimized ? 'h-14' : 'h-[550px]'
                        } glass-card border border-primary/20 shadow-2xl overflow-hidden`}
                >
                    {/* Header */}
                    <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/20 p-1.5 rounded-lg">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold flex items-center gap-1.5">
                                    AgriWise Assistant
                                    <Sparkles className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                                </h3>
                                <div className="flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                    <span className="text-[10px] opacity-80 uppercase tracking-tighter">AI Core v2.4 Active</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setIsMinimized(!isMinimized)}
                                className="p-1 hover:bg-white/10 rounded transition-colors"
                            >
                                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                            </button>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 hover:bg-white/10 rounded transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {!isMinimized && (
                        <>
                            {/* Message List */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 weather-scroll">
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-secondary text-secondary-foreground' : 'bg-primary/20 text-primary'
                                                }`}>
                                                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                            </div>
                                            <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                                    ? 'bg-primary text-primary-foreground rounded-tr-none shadow-md'
                                                    : 'bg-muted/80 backdrop-blur-sm rounded-tl-none border border-border/50 shadow-sm'
                                                }`}>
                                                {msg.content}
                                                <div className={`text-[9px] mt-1.5 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {isLoading && (
                                    <div className="flex justify-start">
                                        <div className="flex gap-3 max-w-[85%]">
                                            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                                                <Bot className="w-4 h-4" />
                                            </div>
                                            <div className="bg-muted/50 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                                                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                                                <span className="text-xs text-muted-foreground italic">Consulting AI model...</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <form
                                onSubmit={handleSend}
                                className="p-4 border-t border-border/40 bg-background/50 backdrop-blur-sm"
                            >
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Ask about crops, water, or status..."
                                        className="w-full pl-4 pr-12 py-3 bg-muted/60 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all text-sm"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim() || isLoading}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="mt-2 flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => { setInput('How is the farm status?'); }}
                                        className="text-[10px] px-2 py-1 bg-white/5 border border-white/10 rounded-full text-muted-foreground hover:bg-white/10 transition-colors"
                                    >
                                        Status Report
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setInput('Best crop to plant?'); }}
                                        className="text-[10px] px-2 py-1 bg-white/5 border border-white/10 rounded-full text-muted-foreground hover:bg-white/10 transition-colors"
                                    >
                                        Crop Advice
                                    </button>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            )}
        </>
    );
}
