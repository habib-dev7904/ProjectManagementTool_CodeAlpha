import { useState } from "react";
import {
  updateComment,
  deleteComment,
} from "../services/commentService";

function CommentCard({ comment, onCommentUpdated }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(comment.text);

  const handleUpdate = async () => {
    try {
      await updateComment(comment.id, { text });

      setIsEditing(false);
      onCommentUpdated();
    } catch (error) {
      console.error(error);
      alert("Failed to update comment.");
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Delete this comment?"
    );

    if (!confirmed) return;

    try {
      await deleteComment(comment.id);
      onCommentUpdated();
    } catch (error) {
      console.error(error);
      alert("Failed to delete comment.");
    }
  };

  return (
    <div className="border rounded p-3 mb-2">
      {isEditing ? (
        <>
          <textarea
            className="w-full border rounded p-2"
            rows="2"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="mt-2">
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white px-3 py-1 rounded mr-2"
            >
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p>{comment.text}</p>

          <div className="mt-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
            >
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CommentCard;