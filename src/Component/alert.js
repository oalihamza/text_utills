import React, { useRef, useEffect } from 'react';

export default function Alert({ alerts }) {
  const refalert = useRef(null);

  useEffect(() => {
    if (alerts && refalert.current) {
      // Scroll alert into view smoothly
      refalert.current.scrollIntoView({ behavior: "smooth", block: "start" });

      // Optional: adjust offset if you have fixed navbar
     // adjust -80 to your navbar height
    }
  }, [alerts]);

  if (!alerts) return null;

  return (
    <div
      ref={refalert}
      className={`alert alert-${alerts.tag} alert-dismissible fade show`}
      role="alert"
      style={{ position: "relative", zIndex: 9999 }} // ensure it's visible
    >
      <strong>{alerts.alert1}</strong>
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="alert"
        aria-label="Close"
      ></button>
    </div>
  );
}
