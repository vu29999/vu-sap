"use client";

import { useState } from "react";
import { Pagination } from "@/components/Pagination";

// Mock API data
interface PostData {
  id: number;
  title: string;
  body: string;
}

export default function PaginationExample() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [posts, setPosts] = useState<PostData[]>([]);
  const [totalItems, setTotalItems] = useState(100);
  const pageSize = 10;

  // This would normally be in a useEffect or triggered by a route change
  const fetchData = async (page: number) => {
    setIsLoading(true);
    try {
      // Example API call to JSONPlaceholder
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${pageSize}`,
      );

      const data = await response.json();
      setPosts(data);

      // Total count from header (JSONPlaceholder specific)
      const totalCount = parseInt(
        response.headers.get("x-total-count") || "100",
      );
      setTotalItems(totalCount);

      setCurrentPage(page);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle page change from URL
  const handlePageChange = (newPage: number) => {
    fetchData(newPage);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">API Pagination Example</h2>

      {isLoading ? (
        <div className="flex justify-center py-8">
          <div className="border-primary h-8 w-8 animate-spin rounded-full border-b-2"></div>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="rounded-md border p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="font-medium">{post.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{post.body}</p>
              </div>
            ))}

            {posts.length === 0 && (
              <div className="py-8 text-center text-gray-500">
                No data available
              </div>
            )}
          </div>

          <div className="mt-6">
            <Pagination
              totalItems={totalItems}
              pageSize={pageSize}
              currentPage={currentPage}
              baseUrl="#"
              onChange={handlePageChange}
            />
          </div>
        </>
      )}
    </div>
  );
}
