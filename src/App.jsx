import React from 'react';

const travelData = [
  {
    id: 1,
    location: "JAPAN",
    title: "Mount Fuji",
    dates: "12 Jan, 2021 - 24 Jan, 2021",
    description: "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.",
    imageUrl: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400&h=500&fit=crop",
    mapLink: "https://www.google.com/maps/place/Mount+Fuji"
  },
  {
    id: 2,
    location: "AUSTRALIA",
    title: "Sydney Opera House",
    dates: "27 May, 2021 - 8 Jun, 2021",
    description: "The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings.",
    imageUrl: "https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=400&h=500&fit=crop",
    mapLink: "https://www.google.com/maps/place/Sydney+Opera+House"
  },
  {
    id: 3,
    location: "NORWAY",
    title: "Geirangerfjord",
    dates: "01 Oct, 2021 - 18 Nov, 2021",
    description: "The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway. It is located entirely in the Stranda Municipality.",
    imageUrl: "https://images.unsplash.com/photo-1601439678777-b2b3c56fa627?w=400&h=500&fit=crop",
    mapLink: "https://www.google.com/maps/place/Geirangerfjord"
  }
];

const styles = {
  body: {
    margin: 0,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale'
  },
  header: {
    background: 'linear-gradient(90deg, #F55A5A 0%, #F55A5A 100%)',
    color: 'white',
    padding: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  headerContent: {
    maxWidth: '800px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  icon: {
    width: '24px',
    height: '24px',
    fill: 'white'
  },
  title: {
    fontSize: '20px',
    fontWeight: '500',
    margin: 0
  },
  main: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '32px 24px'
  },
  card: {
    display: 'flex',
    gap: '20px',
    padding: '24px 0',
    borderBottom: '1px solid #F5F5F5'
  },
  cardLast: {
    display: 'flex',
    gap: '20px',
    padding: '24px 0'
  },
  image: {
    width: '125px',
    height: '168px',
    objectFit: 'cover',
    borderRadius: '5px',
    flexShrink: 0
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },
  locationRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px'
  },
  pinIcon: {
    width: '12px',
    height: '12px',
    fill: '#F55A5A'
  },
  location: {
    fontSize: '10px',
    fontWeight: '400',
    color: '#2B283A',
    letterSpacing: '3px',
    margin: 0
  },
  mapLink: {
    fontSize: '10px',
    color: '#918E9B',
    textDecoration: 'underline',
    marginLeft: '8px'
  },
  cardTitle: {
    fontSize: '25px',
    fontWeight: '700',
    color: '#2B283A',
    margin: '0 0 16px 0'
  },
  dates: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#2B283A',
    margin: '0 0 8px 0'
  },
  description: {
    fontSize: '10px',
    color: '#2B283A',
    lineHeight: '1.5',
    margin: 0
  }
};

function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.headerContent}>
        <svg style={styles.icon} viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
        <h1 style={styles.title}>my travel journal.</h1>
      </div>
    </header>
  );
}

function TravelCard({ travel, isLast }) {
  return (
    <div style={isLast ? styles.cardLast : styles.card}>
      <img 
        src={travel.imageUrl} 
        alt={travel.title}
        style={styles.image}
      />
      
      <div style={styles.content}>
        <div style={styles.locationRow}>
          <svg style={styles.pinIcon} viewBox="0 0 7 10">
            <path fillRule="evenodd" clipRule="evenodd" d="M3.57866 5.25002C2.65532 5.25002 1.90837 4.50221 1.90837 3.57965C1.90837 2.65757 2.65532 1.90911 3.57866 1.90911C4.50167 1.90911 5.24927 2.65757 5.24927 3.57965C5.24927 4.50221 4.50167 5.25002 3.57866 5.25002ZM3.48394 0C1.54227 0 0 1.63678 0 3.65569C0 6.40791 3.48394 10 3.48394 10C3.48394 10 6.96787 6.40791 6.96787 3.65569C6.96787 1.63678 5.42593 0 3.48394 0Z" />
          </svg>
          <span style={styles.location}>{travel.location}</span>
          <a 
            href={travel.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.mapLink}
          >
            View on Google Maps
          </a>
        </div>
        
        <h2 style={styles.cardTitle}>{travel.title}</h2>
        <p style={styles.dates}>{travel.dates}</p>
        <p style={styles.description}>{travel.description}</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={styles.body}>
      <Header />
      <main style={styles.main}>
        {travelData.map((travel, index) => (
          <TravelCard 
            key={travel.id} 
            travel={travel} 
            isLast={index === travelData.length - 1}
          />
        ))}
      </main>
    </div>
  );
}