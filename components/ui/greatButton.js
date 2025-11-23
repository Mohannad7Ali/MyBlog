import React from "react";
import PropTypes from "prop-types";

/**
 * GreatButton
 * - content: node/text to render inside the button
 * - onClick: click handler
 * - className: optional extra tailwind classes
 */
export default function GreatButton({ content, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold text-white " +
        "shadow-2xl transition-transform transform-gpu hover:-translate-y-1 active:translate-y-0 " +
        "focus:outline-none focus:ring-4 focus:ring-indigo-300 " +
        "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 " +
        "hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 "
      }
    >
      {content}
    </button>
  );
}

GreatButton.propTypes = {
  content: PropTypes.node,
  onClick: PropTypes.func,
};

GreatButton.defaultProps = {
  content: "Great Button",
  onClick: undefined,
};
