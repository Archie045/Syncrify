import React, { useState } from 'react';
import { v4 as uuidV4 } from 'uuid';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Room = () => {
    const navigate = useNavigate();

    const [roomId, setRoomId] = useState('');
    const [username, setUsername] = useState('');
    const createNewRoom = (e) => {
        e.preventDefault();
        const id = uuidV4();
        setRoomId(id);
        toast.success('Created a new room');
    };

    const joinRoom = () => {
        if (!roomId || !username) {
            toast.error('ROOM ID & username is required');
            return;
        }

        // Redirect
        navigate(`/editor/${roomId}`, {
            state: {
                username,
            },
        });
    };

    const handleInputEnter = (e) => {
        if (e.code === 'Enter') {
            joinRoom();
        }
    };
    return (
        <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-96">
          <h4 className="text-white text-2xl font-bold mb-6 text-center">
            Paste invitation ROOM ID
          </h4>
          <div className="space-y-4">
            <input
              type="text"
              className="w-full p-3 rounded-lg border-none bg-white text-black focus:outline-none"
              placeholder="ROOM ID"
              onChange={(e) => setRoomId(e.target.value)}
              value={roomId}
              onKeyUp={handleInputEnter}
            />
            <input
              type="text"
              className="w-full p-3 rounded-lg border-none bg-white text-black focus:outline-none"
              placeholder="USERNAME"
              onChange={(e) => setUsername(e.target.value)}
              value={username}
              onKeyUp={handleInputEnter}
            />
            <button
              className="w-full bg-green-500 text-white p-3 rounded-lg hover:bg-green-400 font-semibold"
              onClick={joinRoom}
            >
              Join
            </button>
            <span className="text-white text-sm">
              If you don't have an invite then create &nbsp;
              <a
                onClick={createNewRoom}
                href=""
                className="text-green-500 hover:underline"
              >
                new room
              </a>
            </span>
          </div>
        </div>
      </div>
    );
};

export default Room;
