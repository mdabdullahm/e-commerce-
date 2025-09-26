import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import NotFoundPage from './NotFoundPage';

const BlogPostPage = () => {
  const { postId } = useParams();
  const post = blogPosts.find(p => p.id === parseInt(postId));

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <img src={post.imageUrl} alt={post.title} className="w-full h-80 object-cover rounded-lg mb-8" />
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{post.title}</h1>
      <div className="text-gray-500 mb-8">
        <span>By {post.author}</span> | <span>{post.date}</span>
      </div>
      <div 
        className="prose lg:prose-xl max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }} 
      />
      <Link to="/blog" className="inline-block mt-12 text-blue-600 hover:underline">
        &larr; Back to Blog
      </Link>
    </div>
  );
};

export default BlogPostPage;