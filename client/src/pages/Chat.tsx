import { useStore } from "@/lib/store";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, MoreVertical, Phone, Video } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'seller';
  time: string;
}

export default function Chat() {
  const { user } = useStore();
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Halo, apakah barang ini masih tersedia?", sender: 'user', time: "10:30" },
    { id: '2', text: "Halo kak! Iya barangnya masih ready ya, silakan diorder :)", sender: 'seller', time: "10:32" },
    { id: '3', text: "Kondisinya bagaimana kak? Ada minus?", sender: 'user', time: "10:33" },
    { id: '4', text: "Kondisi 95% mulus kak, minus pemakaian wajar saja karena barang vintage. Detailnya bisa dilihat di foto ya.", sender: 'seller', time: "10:35" }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!messageInput.trim()) return;
    
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text: messageInput,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setMessageInput("");

    // Mock auto-reply
    setTimeout(() => {
      const reply: Message = {
        id: Math.random().toString(36).substr(2, 9),
        text: "Terima kasih pesannya kak, akan kami balas secepatnya ya!",
        sender: 'seller',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, reply]);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px-64px)] md:h-[calc(100vh-64px)] bg-background">
      {/* Chat Header */}
      <div className="p-4 border-b flex items-center justify-between bg-card shadow-sm z-10">
        <div className="flex items-center gap-3">
          <Link href="/store/1">
            <Button variant="ghost" size="icon" className="-ml-2">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <Avatar className="h-10 w-10 border">
            <AvatarImage src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=100&auto=format&fit=crop" />
            <AvatarFallback>VV</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-bold text-sm">Vintage Vault Official</h2>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
              Online
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <Phone className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon">
            <Video className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fdfbf7]">
        <div className="text-center text-xs text-muted-foreground my-4">Hari Ini</div>
        
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                msg.sender === 'user' 
                  ? 'bg-primary text-primary-foreground rounded-tr-none' 
                  : 'bg-white border shadow-sm rounded-tl-none'
              }`}
            >
              <p>{msg.text}</p>
              <div 
                className={`text-[10px] mt-1 text-right ${
                  msg.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                }`}
              >
                {msg.time}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-card border-t">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="shrink-0 rounded-full">
            <Plus className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Input 
            placeholder="Tulis pesan..." 
            className="rounded-full bg-secondary/30 border-transparent focus:bg-background"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <Button 
            size="icon" 
            className="shrink-0 rounded-full bg-primary hover:bg-primary/90"
            onClick={handleSend}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}