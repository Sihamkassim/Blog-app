import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from 'react-router-dom';
import { blogData } from '../data/constant';

const BlogCard = () => {
  return (
    <section className="px-6 md:px-10 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2 py-4">
        {blogData.map((blog) => (
          <Link to={`/blog/${blog.id}`} key={blog.id}>
            <div className="h-[380px] w-[360px] rounded-xl bg-transparent backdrop-blur shadow-lg hover:shadow-xl transition duration-300 flex flex-col">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-lg font-semibold mb-1 line-clamp-2 text-black">
                  {blog.title}
                </h2>

                <p className="text-black text-sm mb-3 line-clamp-3">
                  {blog.description}
                </p>

                <div className="mt-auto flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Avatar className="w-7 h-7">
                      <AvatarImage src={blog.authorImage} alt={blog.author} />
                      <AvatarFallback>{blog.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{blog.author} •</span>
                  </div>
                  <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default BlogCard;
