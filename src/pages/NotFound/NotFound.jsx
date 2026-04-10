import React from 'react';
import { Link } from 'react-router-dom';
import { SearchX, ArrowLeft } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <div className="content-container">
        <div className="character-section">
          <div className="doraemon">
            <div className="eye eye-left"></div>
            <div className="eye eye-right"></div>
            <div className="nose"></div>
            <div className="mouth"></div>
            <div className="bell"></div>
          </div>
        </div>

        <div className="error-number">404</div>
        <h1 className="error-title">This page has entered the void</h1>
        <p className="error-subtitle">
          Even the Shadow Monarch couldn't find this page.
        </p>

        <button
          className="redirect-button"
          onClick={() => navigate("/")}
        >
          Return to Safety
        </button>
      </div>
    </div>
  );
}

export default NotFound;