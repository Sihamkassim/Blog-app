import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "@/components/ui/use-toast";
import { useAtom } from "jotai";
import { BookmarkCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { bookmarkedBlogsAtom } from "../Atoms/bookmarkAtom";

const SavedBlogs = () => {
  const [bookmarkedBlogs, setBookmarkedBlogs] = useAtom(bookmarkedBlogsAtom);

  const removeBookmark = (id, title) => {
    setBookmarkedBlogs((prev) => prev.filter((blog) => blog.id !== id));
    toast({
      title: "Removed from Saved",
      description: `"${title}" was removed from bookmarks.`,
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-white">
      <div className="max-w-4xl w-full space-y-12">
        <h2 className="text-4xl font-bold text-center text-gray-900">Saved Blogs</h2>

        {bookmarkedBlogs.length === 0 ? (
          <p className="text-center text-gray-500">No blogs saved yet.</p>
        ) : (
          <div className="space-y-12">
            {bookmarkedBlogs.map((blog) => (
              <div
                key={blog.id}
                className="relative w-full pb-8 border-b border-gray-100"
              >
                {/* Author and Bookmark row */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={blog.authorImage} />
                      <AvatarFallback>
                        {blog.author.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-sm text-gray-500">By {blog.author}</p>
                  </div>
                  
                  <BookmarkCheck
                    onClick={() => removeBookmark(blog.id, blog.title)}
                    className="text-green-600 cursor-pointer hover:text-red-600"
                    size={20}
                  />
                </div>

                {/* Blog content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 text-center">
                    {blog.title}
                  </h3>
                  
                  {blog.image && (
                    <div className="flex justify-center my-4">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full max-w-2xl h-64 object-cover rounded-lg"
                      />
                    </div>
                  )}
                  
                  <p className="text-base text-gray-600 text-center max-w-2xl mx-auto">
                    {blog.description}
                  </p>
                  
                  <div className="flex justify-center">
                    <Link
                      to={`/blog/${blog.id}`}
                      className="text-blue-500 text-sm font-medium inline-block mt-2 hover:underline"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedBlogs;