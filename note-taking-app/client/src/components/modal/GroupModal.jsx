import React, { useState } from 'react';
import styles from './GroupModal.module.css';

const COLORS = [
  '#FF5733', '#33B5FF', '#33FF57', '#FFC300', '#8E44AD', '#FF33A8'
];

const GroupModal = ({ open, onClose, onCreate }) => {
  const [groupName, setGroupName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  if (!open) return null;

  const handleCreate = () => {
    if (groupName.trim()) {
      onCreate({ groupName, color: selectedColor });
      setGroupName('');
      setSelectedColor(COLORS[0]);
    }
    
  };

  // Prevent modal content click from closing modal
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={handleContentClick}>
        <h2>Create Group</h2>
        <div className={styles.inputContainer}>
            <span>Group Name</span>
        <input
          className={styles.input}
          type="text"
          placeholder="Group Name"
          value={groupName}
          onChange={e => setGroupName(e.target.value)}
        />
        </div>
        <div className={styles.colorSection}>
          <span>Choose Color:</span>
          <div className={styles.colorList}>
            {COLORS.map(color => (
              <span
                key={color}
                className={`${styles.colorBadge} ${selectedColor === color ? styles.selected : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>
        </div>
        <div className={styles.actions}>
          <button className={styles.createBtn} onClick={handleCreate}>Create</button>
        </div>
      </div>
    </div>
  );
};

export default GroupModal;