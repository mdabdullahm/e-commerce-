import { Link } from 'react-router-dom';

const BlogPostCard = ({ post }) => {
  return (
    <Link to={`/blog/${post.id}`} className="block group bg-white shadow-md rounded-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">{post.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
        <div className="text-xs text-gray-500">
          <span>By {post.author}</span> | <span>{post.date}</span>
        </div>
      </div>
    </Link>
  );
};

export default BlogPostCard;