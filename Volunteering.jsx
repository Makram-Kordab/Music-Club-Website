import React, { useState } from 'react';
import { Users, ArrowLeft, CheckCircle, AlertCircle, Calendar, MapPin, Clock } from 'lucide-react';

const VolunteeringSection = () => {
  const [volunteerForm, setVolunteerForm] = useState({
    volunteerName: '',
    phoneNumber: '',
    day: '',
    boothLocation: '',
    startTime: '',
    endTime: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Placeholder event data
  const currentEvent = {
    name: "Live Band Night 2026",
    date: "February 15, 2026",
    volunteeringDays: ["February 10, 2026", "February 11, 2026", "February 12, 2026"],
    availableBooths: ["Main Entrance", "Student Center", "Library Plaza", "Cafeteria"],
    available: true
  };

  // Placeholder existing volunteer shifts (this will come from Google Sheets)
  const [existingShifts, setExistingShifts] = useState([
    { volunteerName: "Sarah Mitchell", day: "February 10, 2026", boothLocation: "Main Entrance", startTime: "10:00 AM", endTime: "12:00 PM" },
    { volunteerName: "John Doe", day: "February 10, 2026", boothLocation: "Student Center", startTime: "10:00 AM", endTime: "12:00 PM" },
    { volunteerName: "Emily Chen", day: "February 10, 2026", boothLocation: "Main Entrance", startTime: "12:00 PM", endTime: "02:00 PM" },
    { volunteerName: "Michael Brown", day: "February 11, 2026", boothLocation: "Library Plaza", startTime: "09:00 AM", endTime: "11:00 AM" },
    { volunteerName: "Lisa Anderson", day: "February 11, 2026", boothLocation: "Cafeteria", startTime: "01:00 PM", endTime: "03:00 PM" },
    { volunteerName: "David Lee", day: "February 12, 2026", boothLocation: "Student Center", startTime: "11:00 AM", endTime: "01:00 PM" }
  ]);

  const handleInputChange = (field, value) => {
    setVolunteerForm({ ...volunteerForm, [field]: value });
  };

  const handleSubmit = () => {
    // Validation
    if (!volunteerForm.volunteerName || !volunteerForm.phoneNumber || !volunteerForm.day || 
        !volunteerForm.boothLocation || !volunteerForm.startTime || !volunteerForm.endTime) {
      setError('Please fill in all required fields');
      return;
    }

    // Phone validation
    if (volunteerForm.phoneNumber.length < 8) {
      setError('Please enter a valid phone number');
      return;
    }

    // Time validation
    if (volunteerForm.startTime >= volunteerForm.endTime) {
      setError('End time must be after start time');
      return;
    }

    // TODO: Connect to Google Sheets and check for conflicts
    console.log('Volunteer shift registered:', volunteerForm);
    
    setError('');
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setVolunteerForm({
        volunteerName: '',
        phoneNumber: '',
        day: '',
        boothLocation: '',
        startTime: '',
        endTime: ''
      });
    }, 3000);
  };

  // Group shifts by day
  const shiftsByDay = existingShifts.reduce((acc, shift) => {
    if (!acc[shift.day]) {
      acc[shift.day] = [];
    }
    acc[shift.day].push(shift);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation Bar */}
      <nav className="bg-black bg-opacity-90 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-white" />
              <span className="text-xl font-bold">LAU MUSIC CLUB - VOLUNTEERING</span>
            </div>
            <a href="#home" className="flex items-center space-x-2 hover:text-gray-300 transition">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Event Information */}
        {currentEvent.available ? (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 mb-8">
            <div className="flex items-center mb-4">
              <Users className="w-8 h-8 text-white mr-3" />
              <h2 className="text-3xl font-bold">Current Event Volunteering</h2>
            </div>
            <div className="space-y-2 text-lg">
              <p><span className="text-gray-400">Event:</span> <span className="font-semibold">{currentEvent.name}</span></p>
              <p><span className="text-gray-400">Event Date:</span> <span className="font-semibold">{currentEvent.date}</span></p>
              <p><span className="text-gray-400">Volunteering Days:</span> <span className="font-semibold">{currentEvent.volunteeringDays.join(', ')}</span></p>
            </div>
          </div>
        ) : (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-12 mb-8 text-center">
            <AlertCircle className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">No Active Volunteering Opportunities</h2>
            <p className="text-gray-400">There are currently no events that need volunteers. Check back soon!</p>
          </div>
        )}

        {currentEvent.available && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Volunteer Registration Form */}
            <div>
              <h1 className="text-3xl font-bold mb-6">Sign Up to Volunteer</h1>
              <p className="text-gray-400 mb-6">
                Register for a volunteering shift. Check existing shifts to avoid conflicts.
              </p>

              {submitted ? (
                <div className="bg-green-900 border border-green-700 text-green-100 p-8 rounded-lg text-center">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-2xl font-semibold mb-2">Shift Registered!</p>
                  <p className="text-lg">Your volunteering shift has been successfully recorded.</p>
                </div>
              ) : (
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  {error && (
                    <div className="bg-red-900 border border-red-700 text-red-100 p-4 rounded-lg mb-6 flex items-center">
                      <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="space-y-5">
                    {/* Volunteer Name */}
                    <div>
                      <label className="block mb-2 font-semibold">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={volunteerForm.volunteerName}
                        onChange={(e) => handleInputChange('volunteerName', e.target.value)}
                        placeholder="Enter your name"
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block mb-2 font-semibold">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={volunteerForm.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        placeholder="+961 XX XXX XXX"
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                      />
                    </div>

                    {/* Day Selection */}
                    <div>
                      <label className="block mb-2 font-semibold">
                        Volunteering Day <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={volunteerForm.day}
                        onChange={(e) => handleInputChange('day', e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                      >
                        <option value="">Select a day</option>
                        {currentEvent.volunteeringDays.map((day, idx) => (
                          <option key={idx} value={day}>{day}</option>
                        ))}
                      </select>
                    </div>

                    {/* Booth Location */}
                    <div>
                      <label className="block mb-2 font-semibold">
                        Booth Location <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={volunteerForm.boothLocation}
                        onChange={(e) => handleInputChange('boothLocation', e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                      >
                        <option value="">Select a booth</option>
                        {currentEvent.availableBooths.map((booth, idx) => (
                          <option key={idx} value={booth}>{booth}</option>
                        ))}
                      </select>
                    </div>

                    {/* Start Time */}
                    <div>
                      <label className="block mb-2 font-semibold">
                        Shift Start Time <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="time"
                        value={volunteerForm.startTime}
                        onChange={(e) => handleInputChange('startTime', e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                      />
                    </div>

                    {/* End Time */}
                    <div>
                      <label className="block mb-2 font-semibold">
                        Shift End Time <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="time"
                        value={volunteerForm.endTime}
                        onChange={(e) => handleInputChange('endTime', e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSubmit}
                      className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition flex items-center justify-center mt-6"
                    >
                      <Users className="w-5 h-5 mr-2" />
                      Register Shift
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Existing Shifts Display */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Existing Volunteer Shifts</h2>
              <p className="text-gray-400 mb-6">
                View all registered shifts to avoid conflicts and find available time slots.
              </p>

              <div className="space-y-6">
                {Object.keys(shiftsByDay).length > 0 ? (
                  Object.keys(shiftsByDay).sort().map((day) => (
                    <div key={day} className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                      <div className="flex items-center mb-4 pb-3 border-b border-gray-700">
                        <Calendar className="w-6 h-6 mr-2 text-white" />
                        <h3 className="text-xl font-bold">{day}</h3>
                      </div>
                      
                      <div className="space-y-3">
                        {shiftsByDay[day].map((shift, idx) => (
                          <div key={idx} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <p className="font-semibold text-lg">{shift.volunteerName}</p>
                              </div>
                            </div>
                            
                            <div className="space-y-1 text-sm text-gray-300">
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                <span>{shift.boothLocation}</span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-2 text-gray-400" />
                                <span>{shift.startTime} - {shift.endTime}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 text-center">
                    <Users className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                    <p className="text-gray-400">No shifts registered yet. Be the first to volunteer!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-black py-8 px-4 border-t border-gray-800 mt-12">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2026 LAU Music Club. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default VolunteeringSection;