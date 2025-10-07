// api/waitlist.js
export default function handler(request, response) {
    if (request.method !== 'POST') {
      return response.status(405).json({ message: 'Method Not Allowed' });
    }
  
    const { email } = request.body;
  
    if (!email || !email.includes('@')) {
      return response.status(400).json({ message: 'A valid email is required.' });
    }
  
    // In a real app, you would save the email to a database (like MongoDB or Supabase)
    // or a marketing service (like Mailchimp). For now, we just log it.
    console.log(`New waitlist signup: ${email}`);
  
    // Send a success response
    return response.status(200).json({ message: `Thank you! ${email} has been added to the waitlist.` });
  }