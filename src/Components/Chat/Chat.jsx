import React, { useState, useEffect, useRef } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, where } from 'firebase/firestore';
import { db, auth } from '../../config/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function Chat({ conversationId }) {
  const [user] = useAuthState(auth);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null); // Ref for the end of the messages container

  // Fetch messages for the current conversation
  useEffect(() => {
    if (user && conversationId) {
      const q = query(
        collection(db, 'messages'),
        where('conversationId', '==', conversationId),
        orderBy('timestamp')
      );

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const messages = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        console.log('Fetched messages:', messages); // Debugging
        setMessages(messages);
      });

      return () => unsubscribe();
    }
  }, [user, conversationId]);

  // Handle sending a new message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (message.trim() === '' || !conversationId) {
      console.error('Message is empty or conversationId is undefined!');
      return;
    }

    console.log('Sending message:', message); // Debugging
    console.log('Conversation ID:', conversationId); // Debugging
    console.log('User UID:', user?.uid); // Debugging
    console.log('User Display Name:', user?.displayName); // Debugging

    try {
      await addDoc(collection(db, 'messages'), {
        text: message,
        uid: user.uid,
        displayName: user.displayName || user.email,
        conversationId: conversationId,
        timestamp: new Date(),
      });
      console.log('Message sent successfully!'); // Debugging
      setMessage('');
    } catch (error) {
      console.error('Error sending message: ', error);
    }
  };

  // Auto-scroll to the bottom of the messages container when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      const messagesContainer = messagesEndRef.current.parentElement;
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-screen">
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.uid === user?.uid ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[70%] p-4 rounded-lg ${
                msg.uid === user?.uid
                  ? 'bg-amber-500 text-gray-900'
                  : 'bg-gray-800 text-white'
              }`}
            >
              <strong className="block text-sm font-semibold mb-1">
                {msg.displayName}
              </strong>
              <p className="text-sm">{msg.text}</p>
              <span className="block text-xs mt-1 text-right opacity-70">
                {new Date(msg.timestamp?.toDate()).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
        {/* Empty div to act as the scroll target */}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      {user && (
        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-gray-400"
              placeholder="Type your message..."
            />
            <button
              type="submit"
              className="p-3 bg-gray-900 text-white rounded-lg hover:bg-amber-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              Send
            </button>
          </div>
        </form>
      )}
    </div>
  );
}