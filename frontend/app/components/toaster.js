"use client";

import { useEffect, useState } from "react";

function Toaster({ type = "default", message, id }) {
  const [showToast, setShowToast] = useState(Boolean(message));

  useEffect(() => {
    if (!message) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowToast(true);
    const timerId = setTimeout(() => {
      setShowToast(false);
    }, 3000);

    return () => clearTimeout(timerId);
  }, [message, type, id]); // Re-triggers even if the same error happens twice

  if (!showToast || !message) return null;

  const alertMap = {
    success: "alert-success",
    error: "alert-error",
    info: "alert-info",
    warning: "alert-warning",
    default: "alert-outline",
  };

  return (
    <div className="toast toast-end z-50">
      <div className={`alert ${alertMap[type] || alertMap.default}`}>
        <span>{message}</span>
      </div>
    </div>
  );
}

export default Toaster;
