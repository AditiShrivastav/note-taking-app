import React, { useState, useRef, useEffect } from 'react';
import styles from './Note.module.css';
import { useParams } from 'react-router-dom';

const Note = () => {
  const { id } = useParams();


  useEffect(() => {
    // Fetch the note details using the ID
    const fetchNote = async () => {
      try {
        const response = await fetch(`http://localhost:4000/api/groups/${id}/notes`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        const data = await response.json();
        if (data) {
          setMessages(data.group.notes);
          setChat({ id: data.group.id, noteName: data.group.name, avatarColor: data.group.color, displayPic: data.group.displayPic });
        }
      } catch (error) {
        console.error('Error fetching note:', error);
      }
    };

    fetchNote();
  }, [id]);

  const [messages, setMessages] = useState([]);
  const [chat, setChat] = useState({ id: '', noteName: '', avatarColor: '', displayPic: '' });
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const handleSend = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    setMessages([...messages, { id: Date.now(), content: input, createdAt: new Date().toISOString() }]);
    setInput('');
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    fetch(`http://localhost:4000/api/groups/${id}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ content: input })
    });
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSend(e);

    }

  };

  function getInitials(name) {
    return name && name
      .split(' ')
      .map(word => word[0]?.toUpperCase())
      .join('');
  }

  // Helper to format date as "9 Mar 2023 10:10 AM"
  function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${day} ${month} ${year} ${hours}:${minutes} ${ampm}`;
  }

  return (
    <div className={styles.chatContainer}>
      <header className={styles.chatHeader}>
        <span className={styles.avatar} style={{ backgroundColor: chat.avatarColor, color: '#fff' }}>
          {chat.displayPic}
        </span>
        <span className={styles.listName}>{chat.noteName}</span>
      </header>
      <section className={styles.chatSection}>
        {messages.map(msg => (
          <div key={msg.id} className={styles.chatMessage}>
            <div className={styles.message}>{msg.content || msg.text}</div>
            {msg.createdAt && (
              <span className={styles.timestamp}>
                {formatDate(msg.createdAt)}
              </span>
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </section>
      <footer className={styles.chatFooter}>
        <form onSubmit={handleSend} className={styles.chatForm}>
          <textarea
            className={styles.chatInput}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Type your message..."
            rows={5}
          />
          <button type="submit" className={styles.sendButton} onClick={handleSend}>
            {input ? <svg width="30" height="25" viewBox="0 0 35 29" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 29V18.125L14.5 14.5L0 10.875V0L34.4375 14.5L0 29Z" fill="#001F8B" />
            </svg> : <svg width="30" height="25" viewBox="0 0 35 29" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 29V18.125L14.5 14.5L0 10.875V0L34.4375 14.5L0 29Z" fill="#ABABAB" />
            </svg>
            }



          </button>
        </form>
      </footer>
    </div>
  );
};

export default Note;