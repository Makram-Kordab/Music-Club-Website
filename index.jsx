import React, { useState } from 'react';
import { Music, Mail, Phone, Send, Calendar, Users, Guitar, Ticket } from 'lucide-react';

const LAUMusicClubHome = () => {
  const [suggestionForm, setSuggestionForm] = useState({
    feedback: '',
    name: '',
    type: 'general'
  });
  const [submitted, setSubmitted] = useState(false);

  // Placeholder committee data
  const committeeMembers = [
    { name: "President Name", role: "President", email: "president@lau.edu", phone: "+961 XX XXX XXX" },
    { name: "Vice President Name", role: "Vice President", email: "vp@lau.edu", phone: "+961 XX XXX XXX" },
    { name: "Treasurer Name", role: "Treasurer", email: "treasurer@lau.edu", phone: "+961 XX XXX XXX" },
    { name: "Events Coordinator", role: "Events Coordinator", email: "events@lau.edu", phone: "+961 XX XXX XXX" }
  ];

  const upcomingEvents = [
    { title: "Live Band Night", date: "February 15, 2026", location: "Campus Amphitheater" },
    { title: "Open Mic Session", date: "February 22, 2026", location: "Music Room" },
    { title: "Music Workshop", date: "March 5, 2026", location: "Lecture Hall B" }
  ];

  const handleSuggestionSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to Google Sheets
    console.log('Suggestion submitted:', suggestionForm);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSuggestionForm({ feedback: '', name: '', type: 'general' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation Bar */}
      <nav className="bg-black bg-opacity-90 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Music className="w-8 h-8 text-white" />
              <span className="text-xl font-bold">LAU MUSIC CLUB</span>
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#home" className="hover:text-gray-300 transition">Home</a>
              <a href="#ticketing" className="hover:text-gray-300 transition">Ticketing</a>
              <a href="#volunteering" className="hover:text-gray-300 transition">Volunteering</a>
              <a href="#reservation" className="hover:text-gray-300 transition">Room Reservation</a>
              <a href="#instruments" className="hover:text-gray-300 transition">Instruments</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-48 h-48 bg-black rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
              <div className="text-center">
                <div className="text-4xl font-bold text-white">LAU</div>
                <div className="text-3xl font-bold text-gray-400 tracking-wider">music</div>
                <div className="text-4xl font-bold text-white">CLUB</div>
              </div>
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">Welcome to LAU Music Club</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Where passion meets melody. Join us in creating unforgettable musical experiences, 
            developing your talents, and building a vibrant community of music enthusiasts. 
            Whether you're a seasoned musician or just beginning your musical journey, 
            there's a place for you here.
          </p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 px-4 bg-gray-800 bg-opacity-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            <a href="#ticketing" className="bg-gray-900 p-6 rounded-lg hover:bg-gray-700 transition text-center">
              <Ticket className="w-12 h-12 mx-auto mb-3 text-white" />
              <h3 className="font-bold text-lg">Get Tickets</h3>
              <p className="text-gray-400 text-sm mt-2">Reserve your spot for upcoming events</p>
            </a>
            <a href="#volunteering" className="bg-gray-900 p-6 rounded-lg hover:bg-gray-700 transition text-center">
              <Users className="w-12 h-12 mx-auto mb-3 text-white" />
              <h3 className="font-bold text-lg">Volunteer</h3>
              <p className="text-gray-400 text-sm mt-2">Help organize amazing events</p>
            </a>
            <a href="#reservation" className="bg-gray-900 p-6 rounded-lg hover:bg-gray-700 transition text-center">
              <Calendar className="w-12 h-12 mx-auto mb-3 text-white" />
              <h3 className="font-bold text-lg">Reserve Room</h3>
              <p className="text-gray-400 text-sm mt-2">Book the music room for practice</p>
            </a>
            <a href="#instruments" className="bg-gray-900 p-6 rounded-lg hover:bg-gray-700 transition text-center">
              <Guitar className="w-12 h-12 mx-auto mb-3 text-white" />
              <h3 className="font-bold text-lg">Instruments</h3>
              <p className="text-gray-400 text-sm mt-2">Explore our instrument collection</p>
            </a>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Upcoming Events</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, idx) => (
              <div key={idx} className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-white transition">
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-gray-400 mb-2">{event.date}</p>
                <p className="text-gray-500">{event.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committee Contact */}
      <section className="py-16 px-4 bg-gray-800 bg-opacity-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Meet Our Committee</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {committeeMembers.map((member, idx) => (
              <div key={idx} className="bg-gray-900 p-6 rounded-lg border border-gray-700">
                <div className="w-20 h-20 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="font-bold text-center mb-1">{member.name}</h3>
                <p className="text-gray-400 text-sm text-center mb-4">{member.role}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-300">
                    <Mail className="w-4 h-4 mr-2" />
                    <a href={`mailto:${member.email}`} className="hover:text-white">{member.email}</a>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Phone className="w-4 h-4 mr-2" />
                    <span>{member.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suggestion Box */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">Suggestion Box</h2>
          <p className="text-gray-400 text-center mb-8">
            Share your feedback, ideas, or concerns with us. Your input helps us improve!
          </p>
          
          {submitted ? (
            <div className="bg-green-900 border border-green-700 text-green-100 p-6 rounded-lg text-center">
              <p className="text-lg font-semibold">Thank you for your feedback!</p>
              <p className="text-sm mt-2">Your suggestion has been submitted successfully.</p>
            </div>
          ) : (
            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <div className="mb-6">
                <label className="block mb-2 font-semibold">Type of Feedback</label>
                <select
                  value={suggestionForm.type}
                  onChange={(e) => setSuggestionForm({...suggestionForm, type: e.target.value})}
                  className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-white"
                >
                  <option value="general">General Feedback</option>
                  <option value="committee">Committee Feedback</option>
                  <option value="complaint">Complaint</option>
                  <option value="idea">Event/Activity Idea</option>
                </select>
              </div>
              
              <div className="mb-6">
                <label className="block mb-2 font-semibold">Your Feedback *</label>
                <textarea
                  value={suggestionForm.feedback}
                  onChange={(e) => setSuggestionForm({...suggestionForm, feedback: e.target.value})}
                  required
                  rows={6}
                  placeholder="Share your thoughts..."
                  className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-white"
                />
              </div>
              
              <div className="mb-6">
                <label className="block mb-2 font-semibold">Your Name (Optional)</label>
                <input
                  type="text"
                  value={suggestionForm.name}
                  onChange={(e) => setSuggestionForm({...suggestionForm, name: e.target.value})}
                  placeholder="Leave blank for anonymous submission"
                  className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:border-white"
                />
              </div>
              
              <button
                onClick={handleSuggestionSubmit}
                className="w-full bg-white text-black font-bold py-3 rounded hover:bg-gray-200 transition flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2" />
                Submit Feedback
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2026 LAU Music Club. All rights reserved.</p>
          <p className="mt-2">Managed by the Student Life Office</p>
        </div>
      </footer>
    </div>
  );
};

export default LAUMusicClubHome;