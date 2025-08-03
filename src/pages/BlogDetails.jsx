import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { useAtom } from "jotai";
import { Bookmark, BookmarkCheck, Edit, Trash } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { bookmarkedBlogsAtom } from "../Atoms/bookmarkAtom";
import { blogData } from "../data/constant";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const BlogDetail = () => {
  const { id } = useParams();
  const originalBlog = blogData.find((b) => String(b.id) === String(id));
  const [bookmarkedBlogs, setBookmarkedBlogs] = useAtom(bookmarkedBlogsAtom);
  const [editedBlog, setEditedBlog] = useState({ ...originalBlog });

  if (!originalBlog) {
    return (
      <div className="p-10 text-center font-bold border">
        Blog not found.
        <Button className="bg-black text-white hover:bg-gray-900 mt-6 mb-5 mx-auto block">
          <Link to="/AllBlogs">Back to All Blogs</Link>
        </Button>
      </div>
    );
  }

  const isBookmarked = bookmarkedBlogs.some((b) => String(b.id) === String(originalBlog.id));

  const toggleBookmark = () => {
    if (isBookmarked) {
      setBookmarkedBlogs((prev) => prev.filter((b) => b.id !== originalBlog.id));
      toast({
        title: "Removed from Saved",
        description: `"${originalBlog.title}" was removed from bookmarks.`,
        variant: "destructive",
      });
    } else {
      setBookmarkedBlogs((prev) => [...prev, originalBlog]);
      toast({
        title: "Saved!",
        description: `"${originalBlog.title}" was added to bookmarks.`,
      });
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setEditedBlog((prev) => ({ ...prev, [id]: value }));
  };

  const handleUpdate = () => {
    toast({
      title: "Updated!",
      description: "Your blog was updated (in UI only for now).",
    });
    // You can add saving to backend or state here.
  };

  return (
    <div className="min-h-screen p-8 flex flex-col items-center bg-gradient-to-b from-transparent">
      <div className="max-w-4xl w-full bg-white/10 backdrop-blur-lg shadow-lg rounded-xl p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src={originalBlog.authorImage} />
              <AvatarFallback>{originalBlog.author?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <p className="font-medium text-black">{originalBlog.author}</p>
              <p className="text-gray-500">
                Posted on {new Date(originalBlog.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="flex gap-3 text-black">
            {isBookmarked ? (
              <BookmarkCheck
                onClick={toggleBookmark}
                className="cursor-pointer hover:text-black"
              />
            ) : (
              <Bookmark
                onClick={toggleBookmark}
                className="cursor-pointer hover:text-black"
              />
            )}

           
            <Dialog>
              <DialogTrigger asChild>
                <Edit className="cursor-pointer hover:text-gray-700" />
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Edit Blog</DialogTitle>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="author" className="text-right">Full Name</Label>
                    <Input
                      id="author"
                      value={editedBlog.author}
                      onChange={handleInputChange}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">Title</Label>
                    <Input
                      id="title"
                      value={editedBlog.title}
                      onChange={handleInputChange}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="description" className="text-right">Description</Label>
                    <Textarea
                      id="description"
                      value={editedBlog.description}
                      onChange={handleInputChange}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="content" className="text-right">Content</Label>
                    <Textarea
                      id="content"
                      value={editedBlog.content}
                      onChange={handleInputChange}
                      className="col-span-3"
                    />
                  </div>
                </div>

                <DialogFooter className="flex justify-end gap-2">
                  <DialogTrigger asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogTrigger>
                  <Button onClick={handleUpdate}>Update</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Trash className="cursor-pointer hover:text-red-600" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-black text-center">
          {editedBlog.title}
        </h2>

        <img
          src={originalBlog.image}
          alt={editedBlog.title}
          className="w-full h-[500px] object-cover rounded-lg"
        />

        <div className="space-y-4 text-black">
          <p className="text-base font-medium">⚫️ {editedBlog.description}</p>
          <p className="text-sm leading-relaxed">⚫️ {editedBlog.content}</p>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-300 pt-4">
          <span>Author: {editedBlog.author}</span>
          <span>{new Date(originalBlog.createdAt).toLocaleDateString()}</span>
        </div>

        <Button className="bg-black text-white hover:bg-gray-900 mx-auto block">
          <Link to="/AllBlogs">Back to All Blogs</Link>
        </Button>
      </div>
    </div>
  );
};

export default BlogDetail;
