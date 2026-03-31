import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import axios from 'axios';

/* 🔥 API LOCAL */
const API = "http://127.0.0.1:8000";

const Chatbot = () => {
const [isOpen, setIsOpen] = useState(false);
const [messages, setMessages] = useState([
{ role: 'assistant', content: '¡Hola! Soy el asistente virtual de oxByte. ¿En qué puedo ayudarte hoy?' }
]);
const [inputMessage, setInputMessage] = useState('');
const [isLoading, setIsLoading] = useState(false);

const sendMessage = async () => {
if (!inputMessage.trim() || isLoading) return;

```
const userMessage = inputMessage.trim();
setInputMessage('');
setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
setIsLoading(true);

try {
  const response = await axios.post(`${API}/chat`, {
    message: userMessage
  });

  setMessages(prev => [
    ...prev,
    { role: 'assistant', content: response.data.reply }
  ]);

} catch (error) {
  setMessages(prev => [
    ...prev,
    { role: 'assistant', content: 'Lo siento, hubo un problema. Contáctanos por WhatsApp al 55 5984 0541.' }
  ]);
} finally {
  setIsLoading(false);
}
```

};

const handleKeyPress = (e) => {
if (e.key === 'Enter' && !e.shiftKey) {
e.preventDefault();
sendMessage();
}
};

return (
<>
{/* BOTÓN FLOTANTE */}
<button
onClick={() => setIsOpen(!isOpen)}
className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-indigo-600 text-white shadow-lg flex items-center justify-center cursor-pointer hover:bg-indigo-700 transition-colors neon-glow pulse-ring"
style={{ zIndex: 9999 }}
>
{isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />} </button>

```
  {/* VENTANA CHAT */}
  {isOpen && (
    <div
      className="fixed bottom-24 right-6 w-[350px] h-[500px] glass rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      style={{ zIndex: 9998 }}
    >
      {/* HEADER */}
      <div className="bg-indigo-600/20 p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Asistente oxByte</p>
            <p className="text-emerald-400 text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              En línea
            </p>
          </div>
        </div>
      </div>

      {/* MENSAJES */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-md'
                  : 'bg-slate-800 text-slate-200 rounded-bl-md'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 text-slate-200 rounded-2xl rounded-bl-md px-4 py-2 text-sm">
              <span className="flex gap-1">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* INPUT */}
      <div className="p-4 border-t border-white/10">
        <div className="flex gap-2">
          <Input
            placeholder="Escribe tu mensaje..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 text-sm"
          />
          <Button
            onClick={sendMessage}
            disabled={isLoading || !inputMessage.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )}
</>
```

);
};

export default Chatbot;
