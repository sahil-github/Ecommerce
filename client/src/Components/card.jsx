import React from 'react';

const Card = ({ image, title, description, buttonText }) => {

  const cardStyle = {
    width: '250px',
    margin: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    borderRadius: '10px',
    overflow: 'hidden',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#678787ff',

  };

  const imageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    
  };

  const contentStyle = {
    padding: '10px',
  };

  const titleStyle = {
    fontSize: '15px',
    fontWeight: 'bold',
  };

  const descriptionStyle = {
    fontSize: '14px',
    color: '#242426ff',
    marginBottom: '5px',
  };

  const buttonStyle = {
    padding: '5px 10px',
    backgroundColor: '#cbe486ff',
    color: 'black',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    alignSelf: 'flex-start',
  };

  return (
  
    <div style={cardStyle}>
      <img src={image} alt="Card" style={imageStyle} />
      <div style={contentStyle}>
        <div style={titleStyle}>{title}</div>
        <div style={descriptionStyle}>{description}</div>
        <button style={buttonStyle}>{buttonText}</button>
      </div>
    </div>
  );
};

export default Card;
