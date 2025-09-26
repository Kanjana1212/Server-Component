"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
};

export default function CommentsPage() {
  const params = useParams();
  const id = params.id as string;   // ดึง id จาก URL

  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<Comment[]>(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then((res) => setComments(res.data))
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>⏳ กำลังโหลด...</p>;
  if (err) return <p>❌ ผิดพลาด: {err}</p>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Comments for Post {id}</h1>
      <ul className="space-y-4">
        {comments.map((c) => (
          <li key={c.id} className="p-4 border rounded-lg shadow">
            <h2 className="font-semibold">{c.name}</h2>
            <p className="text-sm text-gray-600">{c.email}</p>
            <p className="mt-2">{c.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
