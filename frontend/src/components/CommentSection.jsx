import { useEffect, useState } from "react";
import {
  getComments,
  createComment,
} from "../services/commentService";
import CommentCard from "./CommentCard";

function CommentSection({ taskId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchComments = async () => {
    try {
      const data = await getComments(taskId);
      setComments(data.comments);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [taskId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    try {
      await createComment({
        text,
        taskId,
      });

      setText("");
      fetchComments();
    } catch (error) {
      console.error(error);
      alert("Failed to create comment.");
    }
  };

  return (
    <div className="mt-6">
      <h4 className="text-lg font-semibold mb-3">
        Comments
      </h4>

      {loading ? (
        <p>Loading comments...</p>
      ) : comments.length > 0 ? (
        comments.map((comment) => (
          <CommentCard
            key={comment.id}
            comment={comment}
            onCommentUpdated={fetchComments}
          />
        ))
      ) : (
        <p className="text-gray-500">
          No comments yet.
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-4"
      >
        <textarea
          className="w-full border rounded-lg p-2"
          rows="3"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          type="submit"
          className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Comment
        </button>
      </form>
    </div>
  );
}

export default CommentSection;