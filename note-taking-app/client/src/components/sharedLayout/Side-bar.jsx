
import { useState } from 'react';
import styles from './Side-bar.module.css';
import GroupModal from '../modal/GroupModal';
import { useParams } from 'react-router';



function getInitials(name) {
  return name
    .split(' ')
    .map(word => word[0]?.toUpperCase())
    .join('');
}


const Sidebar = ({ noteLists, setModalOpen }) => {
    const { id } = useParams();
  return (
       <>
      
      <div className={styles.sidebarHeaderContainer}>
        <h3 className={styles.sidebarHeader}>Pocket Notes</h3>
        <button className={styles.addButton} onClick={() => setModalOpen(true)}>
          <img src="/assets/plus.svg" alt="" className={styles.addIcon} />
        </button>
        <ul className={styles.listContainer}>
          {noteLists && noteLists.map(list => (
            <a key={list.id} className={styles.listItem} href={`/dashboard/${list.id}`} style={{ backgroundColor: id === list.id ? '#f0f0f0' : 'transparent' }}>
              <span className={styles.avatar} style={{ backgroundColor: list.color ,color: '#fff' }}>
               {list.displayPic}
              </span>
              <span className={styles.listName}>{list.name}</span>
            </a>
          ))}
          {noteLists.length === 0 && (
            <li className={styles.listItem}>No groups available</li>
          )}
        </ul>
      </div>
       </>
    )
  }

export default Sidebar