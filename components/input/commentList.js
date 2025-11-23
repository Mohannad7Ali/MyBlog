// ...existing code...
import React, { useEffect, useState } from "react";
import useSWR from "swr";

function CommentList(props) {
  const [comments, setComments] = useState([]);

  // If you want to load comments from an API, uncomment and adapt this section:

  // useEffect(() => {
  //   if (!props.eventId) return;
  //   async function loadComments() {
  //     try {
  //       const res = await fetch(`/api/comment/${props.eventId}`); // <-- change to your API endpoint
  //       console.log(res);
  //       const contentType = res.headers.get("content-type") || "";
  //       let data;
  //       if (contentType.includes("application/json")) {
  //         data = await res.json();
  //       } else {
  //         const text = await res.text();
  //         console.error("Expected JSON response but received:", text);
  //         data = [];
  //       }
  //       console.log(data);
  //       // adjust the data shape if needed, e.g. setComments(data.comments)
  //       const commentsArray = Array.isArray(data) ? data : data?.comments ?? [];
  //       console.log(commentsArray);
  //       setComments(commentsArray);
  //     } catch (err) {
  //       console.error("Failed to load comments", err);
  //     }
  //   }
  //   loadComments();
  // }, [props.eventId]);
  const fetcher = (url) => fetch(url).then((res) => res.json());
  const { data, error, isLoading } = useSWR(
    `/api/comment/${props.eventId}`,
    fetcher
  );
  useEffect(() => {
    if (data) {
      console.log(data);
      const commentsArray = Array.isArray(data) ? data : data?.comments ?? [];
      console.log(commentsArray);
      setComments(commentsArray);
    }
  }, [data]);

  if (!comments || comments.length === 0) {
    return <p className="text-center text-white-500">No comments yet.</p>;
  }
  if (isLoading) {
    return (
      <div className="text-sm text-green-800 bg-green-50 border border-green-100 p-2 rounded">
        {isLoading}
      </div>
    );
  }
  if (error) {
    return (
      <div className="text-sm text-red-700 bg-red-50 border border-red-100 p-2 rounded">
        {error}
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {comments.map((c) => (
        <li
          key={c.id ?? `${c.name}-${c.id}`}
          className="bg-white p-3 rounded-lg shadow-sm flex gap-3 items-start"
        >
          <div className="flex-shrink-0 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-semibold text-gray-700">
            {(c.name || "A").charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-800">
                {c.name || "Anonymous"}
              </span>
              {c.id && (
                <span className="text-xs text-gray-500">
                  {new Date(c.id).toLocaleString()}
                </span>
              )}
            </div>
            <p className="mt-1 text-gray-700">{c.text ?? c.comment}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default CommentList;
// ...existing code...
