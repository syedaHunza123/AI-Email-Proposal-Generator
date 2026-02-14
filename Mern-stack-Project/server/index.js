const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory data storage
let emailHistory = [];

// Helper function to generate professional emails
const generateEmailContent = (type, inputs) => {
  const { clientName, jobTitle, skills, experience, companyName, myName, valueProp, tone = 'Professional' } = inputs;

  switch (type) {
    case 'freelance':
      return `Subject: Proposal for ${jobTitle} - ${myName}

Hi ${clientName || 'Hiring Manager'},

I hope you're doing well. I'm writing to express my strong interest in the ${jobTitle} project. With over ${experience || 'several'} years of experience in the industry and a deep expertise in ${skills || 'relevant technologies'}, I am confident that I can deliver high-quality results for your needs.

I have a proven track record of [mention a brief achievement]. My goal is to help you [mention a benefit based on job title].

I've attached my portfolio for your review. I would love to discuss how I can contribute to your project's success.

Best regards,
${myName}`;

    case 'job':
      return `Subject: Application for ${jobTitle} - ${myName}

Dear ${clientName || 'Hiring Team'},

I am excited to submit my application for the ${jobTitle} position at ${companyName || 'your company'}. As an experienced professional with a background in ${skills || 'relevant fields'}, I have followed ${companyName}'s growth and am impressed by your recent [mention something specific about the company].

In my previous role at [Previous Company], I successfully [mention a key achievement]. I am eager to bring my skills in ${skills} to your team and contribute to ${companyName}'s continued success.

Thank you for your time and consideration. I look forward to the possibility of discussing my background with you further.

Sincerely,
${myName}`;

    case 'cold':
      return `Subject: Question about ${companyName}'s approach to ${valueProp || 'growth'}

Hi ${clientName || 'there'},

My name is ${myName} and I've been following ${companyName || 'your company'} for some time now. I was particularly impressed by [specific detail].

I'm reaching out because I help companies like yours with ${valueProp || 'strategic solutions'}. Specifically, I've helped clients achieve [specific result]. 

I'd love to have a brief 10-minute chat to see if there's a fit between your needs and what I offer. Would you be open to a quick call next Tuesday?

Best,
${myName}`;

    default:
      return "Invalid email type selected.";
  }
};

// Routes
app.post('/api/generate', (req, res) => {
  try {
    const { type, inputs } = req.body;

    if (!type || !inputs) {
      return res.status(400).json({ error: 'Missing type or inputs' });
    }

    const generatedContent = generateEmailContent(type, inputs);

    const newEntry = {
      id: Date.now(),
      type,
      inputs,
      content: generatedContent,
      createdAt: new Date().toISOString()
    };

    emailHistory.unshift(newEntry); // Add to start of history

    // Simulate slight delay for "AI" feel
    setTimeout(() => {
      res.json(newEntry);
    }, 1500);

  } catch (error) {
    console.error('Error generating email:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/history', (req, res) => {
  res.json(emailHistory);
});

app.delete('/api/history/:id', (req, res) => {
  const { id } = req.params;
  emailHistory = emailHistory.filter(item => item.id !== id);
  res.json({ message: 'Deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
