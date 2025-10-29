import React from 'react';
import './MallDirectory.css'; // Import your CSS file

const MallDirectory = ({ mall }) => {
  return (
    <div>
      <h1 className="mallName">{mall.name}</h1>
      <ul className="stallsList">
        {mall.stalls.map((stall, index) => (
          <li key={index} className="stallItem">
            <button onClick={() => alert(stall.directions)} className="stallButton">
              Discover {stall.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MallDirectory;
