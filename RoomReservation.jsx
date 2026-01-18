import React, { useState } from 'react';
import { DoorOpen, ArrowLeft, CheckCircle, AlertCircle, Clock, Key, Camera, AlertTriangle, Users, CalendarDays, Music } from 'lucide-react';

const RoomReservation = () => {
  const [reservationForm, setReservationForm] = useState({
    memberName: '',
    memberID: '',
    additionalIDs: [''],
    day: '',
    startTime: '',
    endTime: '',
    requestedInstruments: []
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [showPolicies, setShowPolicies] = useState(true);

  // Available instruments (will come from Google Sheets)
  const availableInstruments = [
    { id: 1, name: "Acoustic Guitar", location: "Music Room" },
    { id: 2, name: "Electric Guitar", location: "Music Room" },
    { id: 3, name: "Bass Guitar", location: "Music Room" },
    { id: 4, name: "Keyboard/Piano", location: "Music Room" },
    { id: 5, name: "Drum Set", location: "Music Room" },
    { id: 6, name: "Microphone", location: "Music Room" },
    { id: 7, name: "Amplifier", location: "Music Room" },
    { id: 8, name: "Violin", location: "Ms. Dana's Office" },
    { id: 9, name: "Cajon", location: "Music Room" },
    { id: 10, name: "Ukulele", location: "Ms. Dana's Office" }
  ];

  const handleInputChange = (field, value) => {
    setReservationForm({ ...reservationForm, [field]: value });
  };

  const handleAdditionalIDChange = (index, value) => {
    const newIDs = [...reservationForm.additionalIDs];
    newIDs[index] = value;
    setReservationForm({ ...reservationForm, additionalIDs: newIDs });
  };

  const addIDField = () => {
    setReservationForm({ 
      ...reservationForm, 
      additionalIDs: [...reservationForm.additionalIDs, ''] 
    });
  };

  const removeIDField = (index) => {
    const newIDs = reservationForm.additionalIDs.filter((_, i) => i !== index);
    setReservationForm({ ...reservationForm, additionalIDs: newIDs });
  };

  const handleInstrumentToggle = (instrumentName) => {
    const current = reservationForm.requestedInstruments;
    if (current.includes(instrumentName)) {
      setReservationForm({
        ...reservationForm,
        requestedInstruments: current.filter(i => i !== instrumentName)
      });
    } else {
      setReservationForm({
        ...reservationForm,
        requestedInstruments: [...current, instrumentName]
      });
    }
  };

  const calculateDuration = () => {
    if (!reservationForm.startTime || !reservationForm.endTime) return 0;
    const start = new Date(`2000-01-01T${reservationForm.startTime}`);
    const end = new Date(`2000-01-01T${reservationForm.endTime}`);
    return (end - start) / (1000 * 60); // minutes
  };

  const handleSubmit = () => {
    // Validation
    if (!reservationForm.memberName || !reservationForm.memberID || !reservationForm.day || 
        !reservationForm.startTime || !reservationForm.endTime) {
      setError('Please fill in all required fields');
      return;
    }

    // ID validation
    if (reservationForm.memberID.length < 5) {
      setError('Please enter a valid ID number');
      return;
    }

    // Time validation
    const duration = calculateDuration();
    if (duration < 30) {
      setError('Minimum reservation time is 30 minutes');
      return;
    }
    if (duration > 120) {
      setError('Maximum reservation time is 2 hours per member');
      return;
    }

    // Check time range (8 AM - 10 PM)
    const startHour = parseInt(reservationForm.startTime.split(':')[0]);
    const endHour = parseInt(reservationForm.endTime.split(':')[0]);
    const endMinute = parseInt(reservationForm.endTime.split(':')[1]);
    
    if (startHour < 8 || (endHour > 22) || (endHour === 22 && endMinute > 0)) {
      setError('Room can only be reserved between 8:00 AM and 10:00 PM');
      return;
    }

    if (reservationForm.startTime >= reservationForm.endTime) {
      setError('End time must be after start time');
      return;
    }

    // TODO: Check if member name exists in Members list (Google Sheets)
    // TODO: Check for time conflicts with existing reservations
    console.log('Reservation submitted:', reservationForm);
    
    setError('');
    setSubmitted(true);
    
    // Reset form after 4 seconds
    setTimeout(() => {
      setSubmitted(false);
      setReservationForm({
        memberName: '',
        memberID: '',
        additionalIDs: [''],
        day: '',
        startTime: '',
        endTime: '',
        requestedInstruments: []
      });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation Bar */}
      <nav className="bg-black bg-opacity-90 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <DoorOpen className="w-8 h-8 text-white" />
              <span className="text-xl font-bold">LAU MUSIC CLUB - ROOM RESERVATION</span>
            </div>
            <a href="#home" className="flex items-center space-x-2 hover:text-gray-300 transition">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Important Notice - Camera */}
        <div className="bg-red-900 bg-opacity-30 border-2 border-red-500 rounded-lg p-6 mb-8 flex items-start">
          <Camera className="w-8 h-8 text-red-400 mr-4 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-xl font-bold text-red-400 mb-2">24/7 Camera Surveillance</h3>
            <p className="text-red-200">
              The music room is equipped with a camera that is recording 24/7 for security and safety purposes. 
              By submitting a reservation, you acknowledge and accept that your activities will be monitored.
            </p>
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-4 text-center">Reserve the Music Room</h1>
        <p className="text-gray-400 text-center mb-8">
          Book the music room for practice sessions, rehearsals, or recordings
        </p>

        {/* Key Policies Banner */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-5 flex items-start">
            <Users className="w-6 h-6 text-blue-400 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold mb-1 text-blue-400">Members Only</h4>
              <p className="text-sm text-gray-300">Only Music Club members can reserve the room</p>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-5 flex items-start">
            <Clock className="w-6 h-6 text-green-400 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold mb-1 text-green-400">Operating Hours</h4>
              <p className="text-sm text-gray-300">8:00 AM - 10:00 PM daily</p>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-5 flex items-start">
            <AlertTriangle className="w-6 h-6 text-yellow-400 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold mb-1 text-yellow-400">Duration Limits</h4>
              <p className="text-sm text-gray-300">30 min minimum, 2 hours maximum</p>
            </div>
          </div>
        </div>

        {/* Collapsible Full Policies */}
        <div className="bg-gray-800 border border-yellow-500 rounded-lg mb-8">
          <button 
            onClick={() => setShowPolicies(!showPolicies)}
            className="w-full p-5 flex items-center justify-between hover:bg-gray-750 transition"
          >
            <div className="flex items-center">
              <AlertTriangle className="w-6 h-6 text-yellow-400 mr-3" />
              <h3 className="text-xl font-bold">Room Policies & Guidelines</h3>
            </div>
            <span className="text-2xl text-yellow-400">{showPolicies ? '−' : '+'}</span>
          </button>
          
          {showPolicies && (
            <div className="p-6 pt-2 border-t border-gray-700 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <Key className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-yellow-400 mb-1">Key Collection</p>
                    <p className="text-sm text-gray-300">
                      <strong>8:00 AM - 3:30 PM:</strong> Keys with Ms. Dana Al Omari (WSKSC Level 4)<br/>
                      <strong>After 3:30 PM:</strong> Keys with security at upper gate (members with reservations only)
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Key className="w-5 h-5 text-red-400 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-red-400 mb-1">Key Return</p>
                    <p className="text-sm text-gray-300">
                      Return the key to Ms. Dana <strong>immediately after opening the room</strong>. Always ensure the door is locked when leaving.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-400 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-red-400 mb-1">No Food or Drinks</p>
                    <p className="text-sm text-gray-300">Eating and drinking are strictly prohibited in the music room</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Music className="w-5 h-5 text-red-400 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-red-400 mb-1">Instrument Policy</p>
                    <p className="text-sm text-gray-300">
                      Instruments are ONLY available if reserved in advance. No instruments will be given without prior reservation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <AlertTriangle className="w-5 h-5 text-red-400 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-red-400 mb-1">Equipment Care</p>
                    <p className="text-sm text-gray-300">
                      No instruments or equipment should be damaged. You are responsible for any damage caused. Always unplug all equipment before leaving.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-400 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-red-400 mb-1">Violations</p>
                    <p className="text-sm text-gray-300">
                      Any violation of these rules will result in a warning and potential loss of reservation privileges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Reservation Form */}
        {submitted ? (
          <div className="bg-green-900 border border-green-700 text-green-100 p-8 rounded-lg text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
            <p className="text-2xl font-semibold mb-2">Reservation Confirmed!</p>
            <p className="text-lg mb-4">Your music room reservation has been successfully recorded.</p>
            <div className="bg-green-950 p-4 rounded-lg text-left inline-block">
              <p className="text-sm mb-2"><strong>Remember:</strong></p>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>Collect key from Ms. Dana or security</li>
                <li>Return key immediately after opening</li>
                <li>Lock the door when leaving</li>
                <li>Unplug all equipment</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
            {error && (
              <div className="bg-red-900 border border-red-700 text-red-100 p-4 rounded-lg mb-6 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-6">
              {/* Member Information */}
              <div className="border-b border-gray-700 pb-6">
                <h3 className="text-2xl font-bold mb-4">Your Information</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 font-semibold">
                      Your Name (Member) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={reservationForm.memberName}
                      onChange={(e) => handleInputChange('memberName', e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                    />
                    <p className="text-gray-500 text-sm mt-1">Must be a registered Music Club member</p>
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Your ID Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={reservationForm.memberID}
                      onChange={(e) => handleInputChange('memberID', e.target.value)}
                      placeholder="Enter your student ID"
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Attendees */}
              <div className="border-b border-gray-700 pb-6">
                <h3 className="text-2xl font-bold mb-2">Additional Attendees</h3>
                <p className="text-gray-400 mb-4">Enter ID numbers of other people joining you (they can be non-members)</p>
                
                {reservationForm.additionalIDs.map((id, index) => (
                  <div key={index} className="flex gap-3 mb-3">
                    <input
                      type="text"
                      value={id}
                      onChange={(e) => handleAdditionalIDChange(index, e.target.value)}
                      placeholder={`Attendee ${index + 1} ID`}
                      className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                    />
                    {reservationForm.additionalIDs.length > 1 && (
                      <button
                        onClick={() => removeIDField(index)}
                        className="px-4 py-2 bg-red-900 hover:bg-red-800 rounded-lg transition"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                
                <button
                  onClick={addIDField}
                  className="mt-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition text-sm"
                >
                  + Add Another Attendee
                </button>
              </div>

              {/* Date and Time */}
              <div className="border-b border-gray-700 pb-6">
                <h3 className="text-2xl font-bold mb-4">Reservation Details</h3>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block mb-2 font-semibold">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={reservationForm.day}
                      onChange={(e) => handleInputChange('day', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      Start Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      value={reservationForm.startTime}
                      onChange={(e) => handleInputChange('startTime', e.target.value)}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                    />
                    <p className="text-gray-500 text-xs mt-1">Available: 8:00 AM - 10:00 PM</p>
                  </div>

                  <div>
                    <label className="block mb-2 font-semibold">
                      End Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      value={reservationForm.endTime}
                      onChange={(e) => handleInputChange('endTime', e.target.value)}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition"
                    />
                    {calculateDuration() > 0 && (
                      <p className="text-gray-500 text-xs mt-1">
                        Duration: {calculateDuration()} minutes
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Instruments */}
              <div>
                <h3 className="text-2xl font-bold mb-2">Request Instruments (Optional)</h3>
                <p className="text-yellow-400 mb-4 flex items-start">
                  <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">
                    Instruments are ONLY available if reserved in advance. If you don't reserve instruments now, 
                    you will NOT be able to borrow them without submitting a new reservation request.
                  </span>
                </p>

                <div className="grid md:grid-cols-2 gap-3">
                  {availableInstruments.map((instrument) => (
                    <label
                      key={instrument.id}
                      className="flex items-center bg-gray-900 p-4 rounded-lg border border-gray-700 hover:border-gray-500 cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        checked={reservationForm.requestedInstruments.includes(instrument.name)}
                        onChange={() => handleInstrumentToggle(instrument.name)}
                        className="w-5 h-5 mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">{instrument.name}</p>
                        <p className="text-xs text-gray-400">{instrument.location}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-white text-black font-bold py-4 rounded-lg hover:bg-gray-200 transition flex items-center justify-center text-lg mt-8"
              >
                <DoorOpen className="w-6 h-6 mr-2" />
                Submit Reservation
              </button>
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

export default RoomReservation;