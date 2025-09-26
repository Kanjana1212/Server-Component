import Link from "next/link";

export default function CommentsIndex() {
  const postIds = [1, 8, 10, 79]; // อันนี้ตามที่อาจารย์ให้มา

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">เลือก Post ที่ต้องการดู Comments</h1>
      <ul className="space-y-2">
        {postIds.map((id) => (
          <li key={id}>
            <Link href={`/comments/${id}`} className="text-blue-500 underline">
              ดู Comments ของ Post {id}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
