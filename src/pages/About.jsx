import about2 from "../assets/about1.png";
import about1 from "../assets/about2.png";

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">About This Blog</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
        <img
          src={about1}
          alt="People writing blogs"
          className="rounded-xl shadow-md w-full h-auto object-cover"
        />
        <div>
          <h2 className="text-2xl font-semibold mb-4">Why We Blog</h2>
          <p className="text-gray-700 leading-relaxed">
            Blogging is a powerful way to express thoughts, share experiences, and spark conversations. 
            This platform gives writers of all backgrounds a space to tell stories, educate others, or simply inspire. 
            Whether you're into tech, travel, self-growth, or just journaling — blogging brings your voice to the world.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Built for Writers & Readers</h2>
          <p className="text-gray-700 leading-relaxed">
            Our blog platform is designed with simplicity in mind. You can easily post articles, 
            read featured content, save your favorite posts, and even connect with others through engaging writing.
            Start writing your story — or read someone else's journey.
          </p>
        </div>
        <img
          src={about2}
          alt="People reading blogs"
          className="rounded-xl shadow-md w-full h-auto object-cover"
        />
      </div>
    </div>
  );
};

export default About;
