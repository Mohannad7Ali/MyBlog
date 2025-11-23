import NotificationContext from "@/store/notification-context";
import React, { useContext, useState } from "react";

/**
 * NewComment component
 * Props:
 *  - apiUrl (string) optional, default '/api/comments'
 *  - onAdded (function) optional, called with response data after successful submit
 */
export default function NewComment({
  apiUrl = "/api/comments",
  onAdded,
  eventId,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState({});
  const notifCtx = useContext(NotificationContext);
  const maxCommentLength = 1000;

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else {
      // simple email check
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(email)) e.email = "Enter a valid email.";
    }
    if (!comment.trim()) e.comment = "Comment cannot be empty.";
    else if (comment.length > maxCommentLength)
      e.comment = `Comment must be under ${maxCommentLength} characters.`;
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setSuccessMessage("");
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);

    try {
      notifCtx.showNotification({
        title: "pending",
        status: "pending",
        message: `sending `,
      });
      const res = await fetch(`/api/comment/${eventId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          text: comment.trim(),
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        notifCtx.showNotification({
          title: "error",
          status: "error",
          message: `Failed to submit comment. `,
        });
        const msg = body.message || "Failed to submit comment.";
        setErrors({ general: msg });
      } else {
        const data = await res.json().catch(() => ({}));
        setSuccessMessage("Comment submitted successfully!");
        notifCtx.showNotification({
          title: "success",
          status: "success",
          message: `Comment submitted successfully! `,
        });
        setName("");
        setEmail("");
        setComment("");
        setErrors({});
        if (typeof onAdded === "function") onAdded(data);
        // auto-hide success after a bit
        setTimeout(() => setSuccessMessage(""), 4000);
      }
    } catch (err) {
      setErrors({ general: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto bg-white/70 backdrop-blur-sm shadow-md rounded-lg p-6 md:p-8 space-y-4"
      aria-label="New comment form"
    >
      <h3 className="text-lg font-semibold text-gray-800">Leave a comment</h3>

      {errors.general && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-100 p-2 rounded">
          {errors.general}
        </div>
      )}

      {successMessage && (
        <div className="text-sm text-green-800 bg-green-50 border border-green-100 p-2 rounded">
          {successMessage}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex flex-col">
          <span className="text-sm text-gray-700 mb-1">Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-indigo-300 transition ${
              errors.name ? "border-red-300" : "border-gray-200"
            }`}
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            required
          />
          {errors.name && (
            <span id="name-error" className="text-xs text-red-600 mt-1">
              {errors.name}
            </span>
          )}
        </label>

        <label className="flex flex-col">
          <span className="text-sm text-gray-700 mb-1">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-indigo-300 transition ${
              errors.email ? "border-red-300" : "border-gray-200"
            }`}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <span id="email-error" className="text-xs text-red-600 mt-1">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <label className="flex flex-col">
        <span className="text-sm text-gray-700 mb-1">Comment</span>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className={`px-3 py-2 rounded border h-32 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-300 transition ${
            errors.comment ? "border-red-300" : "border-gray-200"
          }`}
          placeholder="Share your thoughts..."
          maxLength={maxCommentLength}
          aria-invalid={!!errors.comment}
          aria-describedby={errors.comment ? "comment-error" : undefined}
          required
        />
        <div className="flex items-center justify-between mt-1">
          {errors.comment ? (
            <span id="comment-error" className="text-xs text-red-600">
              {errors.comment}
            </span>
          ) : (
            <span className="text-xs text-gray-500">
              {comment.length}/{maxCommentLength}
            </span>
          )}
        </div>
      </label>

      <div className="flex items-center justify-end space-x-3">
        <button
          type="submit"
          disabled={loading}
          className={`inline-flex items-center px-4 py-2 rounded-md text-white font-medium transition ${
            loading
              ? "bg-indigo-300 cursor-not-allowed"
              : "bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600"
          }`}
        >
          {loading ? "Submitting..." : "Submit Comment"}
        </button>
      </div>
    </form>
  );
}
