import React, { useState } from 'react';
import { Guitar, ArrowLeft, MapPin, Youtube, Music, Info, Mic, Radio } from 'lucide-react';

const InstrumentsSection = () => {
  const [selectedInstrument, setSelectedInstrument] = useState(null);

  // Instruments data (will come from Google Sheets)
  const instruments = [
    {
      id: 1,
      name: "Acoustic Guitar",
      type: "String Instrument",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Classic acoustic guitar perfect for beginners and advanced players."
    },
    {
      id: 2,
      name: "Electric Guitar",
      type: "String Instrument (Electric)",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Electric guitar with amplifier. Learn proper setup and care."
    },
    {
      id: 3,
      name: "Bass Guitar",
      type: "String Instrument (Electric)",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1612225330812-0ac22e4c5321?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "4-string bass guitar for rhythm and groove."
    },
    {
      id: 4,
      name: "Keyboard/Piano",
      type: "Keyboard Instrument (Electric)",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Digital keyboard with multiple sound options."
    },
    {
      id: 5,
      name: "Drum Set",
      type: "Percussion Instrument",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Full drum set including bass drum, snare, toms, and cymbals."
    },
    {
      id: 6,
      name: "Violin",
      type: "String Instrument",
      location: "Ms. Dana's Office",
      imageUrl: "https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Classical violin with bow. Must be handled with care."
    },
    {
      id: 7,
      name: "Cajon",
      type: "Percussion Instrument",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1519683384663-0d87f1cb6e81?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Box-shaped percussion instrument for rhythm."
    },
    {
      id: 8,
      name: "Ukulele",
      type: "String Instrument",
      location: "Ms. Dana's Office",
      imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Small 4-string instrument, great for beginners."
    },
    {
      id: 9,
      name: "Amplifier",
      type: "Audio Equipment",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1558531304-a4773b7e3a9c?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Guitar amplifier for electric instruments."
    }
  ];

  // Equipment section
  const equipment = [
    {
      id: 10,
      name: "Audio Mixer",
      type: "Audio Equipment (Electric)",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Professional audio mixer for managing multiple sound sources. Learn proper startup, channel configuration, and shutdown procedures."
    },
    {
      id: 11,
      name: "Microphones",
      type: "Audio Equipment",
      location: "Music Room",
      imageUrl: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400",
      videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
      description: "Professional microphones with stands. Learn proper setup, positioning, and cable management."
    }
  ];

  const LocationBadge = ({ location }) => (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
      location === "Music Room" 
        ? "bg-blue-900 text-blue-200 border border-blue-700" 
        : "bg-purple-900 text-purple-200 border border-purple-700"
    }`}>
      <MapPin className="w-4 h-4 mr-1" />
      {location}
    </div>
  );

  const InstrumentCard = ({ instrument }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden hover:border-white transition group">
      {/* Image */}
      <div className="relative h-64 bg-gray-900 overflow-hidden">
        <img 
          src={instrument.imageUrl} 
          alt={instrument.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <LocationBadge location={instrument.location} />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2">{instrument.name}</h3>
        <p className="text-gray-400 mb-4">{instrument.type}</p>
        <p className="text-gray-300 text-sm mb-4">{instrument.description}</p>

        {/* Video Tutorial Button */}
        <a
          href={instrument.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition"
        >
          <Youtube className="w-5 h-5 mr-2" />
          Watch Tutorial Video
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation Bar */}
      <nav className="bg-black bg-opacity-90 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Guitar className="w-8 h-8 text-white" />
              <span className="text-xl font-bold">LAU MUSIC CLUB - INSTRUMENTS</span>
            </div>
            <a href="#home" className="flex items-center space-x-2 hover:text-gray-300 transition">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Our Instruments</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our collection of instruments available for Music Club members. 
            Watch tutorial videos to learn how to properly use and care for each instrument.
          </p>
        </div>

        {/* Important Note */}
        <div className="bg-yellow-900 bg-opacity-30 border-2 border-yellow-500 rounded-lg p-6 mb-12 flex items-start">
          <Info className="w-8 h-8 text-yellow-400 mr-4 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-xl font-bold text-yellow-400 mb-2">Interested in Learning?</h3>
            <p className="text-yellow-200">
              If you're interested in learning how to play any of these instruments, please contact the Music Club committee. 
              We can arrange lessons, workshops, or connect you with experienced members who can help guide your musical journey.
            </p>
          </div>
        </div>

        {/* Location Legend */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <div className="flex items-center bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
            <MapPin className="w-5 h-5 text-blue-400 mr-2" />
            <span className="text-blue-400 font-semibold mr-2">Music Room:</span>
            <span className="text-gray-300">Available in the music room</span>
          </div>
          <div className="flex items-center bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
            <MapPin className="w-5 h-5 text-purple-400 mr-2" />
            <span className="text-purple-400 font-semibold mr-2">Ms. Dana's Office:</span>
            <span className="text-gray-300">Stored for safety (WSKSC Level 4)</span>
          </div>
        </div>

        {/* Instruments Grid */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <Music className="w-8 h-8 mr-3 text-white" />
            <h2 className="text-3xl font-bold">Musical Instruments</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instruments.map((instrument) => (
              <InstrumentCard key={instrument.id} instrument={instrument} />
            ))}
          </div>
        </div>

        {/* Audio Equipment Section */}
        <div className="border-t border-gray-700 pt-16">
          <div className="flex items-center mb-8">
            <Radio className="w-8 h-8 mr-3 text-white" />
            <h2 className="text-3xl font-bold">Audio Equipment</h2>
          </div>
          <p className="text-gray-400 mb-8 text-lg">
            Learn how to properly set up and operate our audio equipment. These tutorials cover startup procedures, 
            basic operations, and important safety measures to prevent damage.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {equipment.map((item) => (
              <div key={item.id} className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden hover:border-white transition">
                {/* Image */}
                <div className="relative h-80 bg-gray-900 overflow-hidden">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <LocationBadge location={item.location} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-400 mb-4">{item.type}</p>
                  <p className="text-gray-300 text-sm mb-6">{item.description}</p>

                  {/* Video Tutorial Button */}
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition"
                  >
                    <Youtube className="w-5 h-5 mr-2" />
                    Watch Setup Tutorial
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Reminder */}
        <div className="mt-12 bg-red-900 bg-opacity-30 border-2 border-red-500 rounded-lg p-6 flex items-start">
          <Info className="w-8 h-8 text-red-400 mr-4 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-xl font-bold text-red-400 mb-2">Important Reminder</h3>
            <p className="text-red-200">
              All instruments and equipment are valuable club property. Please watch the tutorial videos before using any equipment, 
              especially electrical items. Any damage caused by improper use will be the responsibility of the member who reserved the equipment. 
              If you're unsure about anything, please contact the committee for guidance.
            </p>
          </div>
        </div>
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

export default InstrumentsSection;