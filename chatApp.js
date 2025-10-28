// ChatApp.js
import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000');

function ChatApp() {
    const [name, setName] = useState('');
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        socket.on('chatMessage', (data) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => {
            socket.off('chatMessage');
        };
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = () => {
        if (input && name) {
            socket.emit('chatMessage', { name, text: input });
            setInput('');
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
            <h2>Real-Time Chat</h2>
            <input
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', marginBottom: 8 }}
            />
            <div style={{
                border: '1px solid #ccc',
                height: 200,
                overflowY: 'auto',
                marginBottom: 8,
                padding: 8
            }}>
                {messages.map((msg, idx) => (
                    <div key={idx}><strong>{msg.name}</strong>: {msg.text}</div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <input
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{ width: '75%', marginRight: 8 }}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
}

export default ChatApp;
