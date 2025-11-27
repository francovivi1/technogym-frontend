import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import customCss from "./ProLock.module.css";

export default function ProLock() {

  const navigate = useNavigate();


  return (
    <div className={customCss.container}>
      <p>Esta rutina es parte del <strong>Plan PRO</strong>.</p>

      <button
        className={customCss.btn}
        onClick={() => navigate("/planes")}
      >
        Desbloquear Plan PRO
      </button>
    </div>
  );
}