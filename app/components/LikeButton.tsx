"use client";
import { MouseEventHandler, useState } from "react";

export default function LikeButton() {
    const [likes, setLikes] = useState(0);
    const [liked, setLiked] = useState(false);

    const handleLike: MouseEventHandler = (e) => {
        // stop propagating event
        e.stopPropagation();  // <- stoppe event bubbling zum parent 
        e.preventDefault(); //   <- Verhindert Standartverhalten des Browsers

        if (!liked) {
            setLikes(likes + 1);
            setLiked(true);
        } else {
            setLikes(likes - 1);
            setLiked(false);
        }
    };

    return (
        <button
            onClick={handleLike}
            className={`flex items-center gap-2 px-3 py-1 rounded-md ${liked ? "text-red-500" : "text-gray-500"}`}
        >
            <span>{liked ? "❤️" : "🤍"}</span>
            <span>{likes}</span>
        </button>
    );
}