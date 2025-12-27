import React, { useState, useEffect, useRef } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, where, doc, setDoc, getDoc } from 'firebase/firestore';
import { db, auth } from '../../config/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { v4 as uuidv4 } from 'uuid';

export default function UserChat() {
  const [user] = useAuthState(auth);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const messagesContainerRef = useRef(null); // Ref for the messages container

  // Fetch the user's conversationId from Firestore on login
  useEffect(() => {
    if (user) {
      const fetchConversationId = async () => {
        const userConversationRef = doc(db, 'userConversations', user.uid);
        const userConversationDoc = await getDoc(userConversationRef);

        if (userConversationDoc.exists()) {
          setConversationId(userConversationDoc.data().conversationId);
        }
      };

      fetchConversationId();
    }
  }, [user]);

  // Start a new conversation
  const startNewConversation = async () => {
    const newConversationId = uuidv4(); // Generate a unique ID
    console.log('New Conversation ID:', newConversationId); // Debugging

    // Store the conversationId in Firestore
    if (user) {
      const userConversationRef = doc(db, 'userConversations', user.uid);
      await setDoc(userConversationRef, { conversationId: newConversationId });
      setConversationId(newConversationId);
    }
  };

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
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-screen">
      {/* Messages Container */}
      <div
        ref={messagesContainerRef} // Attach the ref to the messages container
        className="flex-1 overflow-y-auto p-6 space-y-4"
      >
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
      </div>

      {/* Input Area */}
      {user ? (
        <div className="p-4 border-t border-gray-700">
          {!conversationId ? (
            <button
              onClick={startNewConversation}
              className="w-full p-3 bg-amber-500 text-gray-900 rounded-lg hover:bg-amber-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              Start New Conversation
            </button>
          ) : (
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 p-3rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-gray-400"
                placeholder="Type your message..."
              />
              <button
                type="submit"
                className="p-3 bg-gray-900 text-white rounded-lg hover:bg-amber-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Send
              </button>
            </form>
          )}
        </div>
      ) : (
        <div className="p-4 bg-gray-800 border-t border-gray-700 text-center">
          <p className="text-gray-400">Please sign in to start a conversation.</p>
        </div>
      )}
    </div>
  );
}