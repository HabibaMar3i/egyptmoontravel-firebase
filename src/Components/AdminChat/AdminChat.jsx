import React, { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../../config/firebase';
import Chat from '../Chat/Chat';

export default function AdminChat() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);

  // Fetch all unique conversations with user names
  useEffect(() => {
    const q = query(collection(db, 'messages'), orderBy('timestamp'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const convs = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Group messages by conversationId and extract user names
      const conversationMap = new Map();
      convs.forEach((conv) => {
        if (!conversationMap.has(conv.conversationId)) {
          conversationMap.set(conv.conversationId, {
            id: conv.conversationId,
            userName: conv.displayName || `User ${conv.uid.slice(0, 5)}`, // Fallback if no displayName is set
          });
        }
      });

      const uniqueConversations = Array.from(conversationMap.values());
      console.log('Fetched conversations:', uniqueConversations); // Debugging
      setConversations(uniqueConversations);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-800 text-white shadow-lg">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold">Conversations</h2>
          <p className="text-sm text-gray-400 mt-1">Select a conversation to view messages</p>
        </div>
        <ul className="overflow-y-auto h-[calc(100vh-7rem)] p-4">
          {conversations.map((conv) => (
            <li key={conv.id} className="mb-2">
              <button
                onClick={() => setSelectedConversation(conv.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                  selectedConversation === conv.id
                    ? 'bg-amber-500 text-white hover:bg-amber-600'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
              >
                <span className="truncate block">{conv.userName}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white shadow-lg rounded-l-lg overflow-hidden">
        {selectedConversation ? (
          <Chat conversationId={selectedConversation} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 text-lg">Select a conversation to view messages</p>
          </div>
        )}
      </div>
    </div>
  );
}