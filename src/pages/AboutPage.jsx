const AboutPage = () => {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
          About Shopify
        </h1>
        
        <div className="prose prose-lg text-gray-700 mx-auto">
          <p>
            Welcome to Shopify, your number one source for all things amazing. We're dedicated to giving you the very best of products, with a focus on quality, customer service, and uniqueness.
          </p>
          <p>
            Founded in 2024 by a team of passionate developers and designers, Shopify has come a long way from its beginnings. When we first started out, our passion for creating a seamless and enjoyable online shopping experience drove us to build this platform. We now serve customers all over the world and are thrilled to be a part of the fair-trade wing of the e-commerce industry.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-4">Our Mission</h2>
          <p>
            Our mission is to provide a curated selection of high-quality products that bring joy and convenience to your life. We believe in sustainable practices and work with suppliers who share our values.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-4">Why Choose Us?</h2>
          <ul>
            <li><strong>Quality Assurance:</strong> Every product is hand-picked and tested for quality.</li>
            <li><strong>Customer First:</strong> We provide 24/7 customer support to help you with any queries.</li>
            <li><strong>Fast & Secure Shipping:</strong> We ensure your products reach you safely and on time.</li>
          </ul>
          
          <p className="mt-8">
            We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;