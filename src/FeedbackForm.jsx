import React, { useState } from 'react';

function FeedbackForm() {
  const [name, setName] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>Feedback Form</h1>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ margin: '10px', padding: '5px' }}
          />
          <br />
          <textarea
            placeholder="Your Feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows="4"
            cols="30"
            style={{ margin: '10px', padding: '5px' }}
          />
          <br />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <h3>Thank you, {name || 'Guest'}!</h3>
          <p>Your feedback: {feedback}</p>
        </div>
      )}
    </div>
  );
}

export default FeedbackForm;
