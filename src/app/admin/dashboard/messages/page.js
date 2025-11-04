'use client';

import { useState, useEffect } from 'react';
import { FaTrash, FaEnvelope, FaEnvelopeOpen } from 'react-icons/fa';

export default function MessagesManagement() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/admin/messages');
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      const response = await fetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchMessages();
      }
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  };

  const toggleReadStatus = async (id, currentStatus) => {
    try {
      const response = await fetch(`/api/admin/messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read_status: currentStatus === 1 ? 0 : 1 }),
      });

      if (response.ok) {
        fetchMessages();
      }
    } catch (error) {
      console.error('Error updating message:', error);
    }
  };

  if (isLoading) {
    return <div className="text-white">Loading...</div>;
  }

  const unreadCount = messages.filter(m => m.read_status === 0).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Messages</h1>
        <p className="text-gray-400">
          {messages.length} total messages ({unreadCount} unread)
        </p>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-[#2E303F] p-8 rounded-lg text-center">
            <p className="text-gray-400">No messages yet</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`bg-[#2E303F] p-6 rounded-lg ${
                message.read_status === 0 ? 'border-l-4 border-[#50B1A2]' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-white">{message.name}</h3>
                    {message.read_status === 0 && (
                      <span className="bg-[#50B1A2] text-white px-2 py-1 rounded-full text-xs">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-1">{message.email}</p>
                  <p className="text-gray-500 text-xs">
                    {new Date(message.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleReadStatus(message.id, message.read_status)}
                    className="text-[#50B1A2] hover:text-[#2B9F83] p-2"
                    title={message.read_status === 1 ? 'Mark as unread' : 'Mark as read'}
                  >
                    {message.read_status === 1 ? <FaEnvelopeOpen /> : <FaEnvelope />}
                  </button>
                  <button
                    onClick={() => handleDelete(message.id)}
                    className="text-[#F43F5E] hover:text-red-600 p-2"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
              <div className="bg-[#141418] p-4 rounded-lg">
                <h4 className="text-white font-semibold mb-2">{message.subject}</h4>
                <p className="text-gray-300 whitespace-pre-wrap">{message.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

