import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";

const RecentBlog = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-8">Recent Blog Posts</h1>
      <BlogCard />

      <Button className="items-center justify-center bg-black text-white hover:bg-gray-900 mt-6 mb-5 mx-auto block">
        <Link to="/AllBlogs">
          View All Blogs
        </Link>
      </Button>
    </div>
  );
};

export default RecentBlog;
