import React from 'react';

const LoyaltyCard = ({ ordersCompleted = 0 }) => {
  const totalSlots = 10;
  
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Your Progress</h3>
      <div style={styles.grid}>
        {[...Array(totalSlots)].map((_, i) => {
          const isCompleted = i < ordersCompleted;
          const isLast = i === 9;
          
          return (
            <div 
              key={i} 
              style={{
                ...styles.slot,
                backgroundColor: isCompleted ? '#4CAF50' : '#E0E0E0',
                border: isLast ? '3px dashed #ff82a5' : 'none', // Thicker border for free slot
              }}
            >
              {isCompleted ? (
                <span style={styles.check}>✓</span>
              ) : isLast ? (
                <span style={styles.freeText}>FREE</span>
              ) : (
                <span style={styles.number}>{i + 1}</span>
              )}
            </div>
          );
        })}
      </div>
      <p style={styles.status}>
        {ordersCompleted >= 10 
          ? "You've earned a free order!" 
          : `${10 - ordersCompleted} more orders until your freebie!`}
      </p>
    </div>
  );
};

const styles = {
  // Increased padding and maxWidth
  card: { 
    padding: '30px', 
    borderRadius: '20px', 
    background: '#fff', 
    boxShadow: '0 8px 12px rgba(0,0,0,0.15)', 
    maxWidth: '450px', // Wider card
    margin: '0 auto' 
  },
  title: { 
    textAlign: 'center', 
    margin: '0 0 25px 0', 
    color: '#333',
    fontSize: '24px' // Larger title
  },
  // Increased gap between slots
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(5, 1fr)', 
    gap: '15px' 
  },
  // Increased slot dimensions
  slot: { 
    width: '65px',  // Larger circles
    height: '65px', 
    borderRadius: '50%', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    transition: 'all 0.3s ease' 
  },
  check: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: '22px' // Larger checkmark
  },
  number: { 
    color: '#999', 
    fontSize: '18px' // Larger numbers
  },
  freeText: { 
    color: '#ff82a5', 
    fontSize: '14px', // Larger "FREE" text
    fontWeight: 'bold' 
  },
  status: { 
    textAlign: 'center', 
    marginTop: '25px', 
    fontSize: '18px', // Larger status text
    color: '#666',
    fontWeight: '500'
  }
};

export default LoyaltyCard;
