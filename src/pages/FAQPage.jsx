import React, { useState } from 'react';

const faqData = [
  { question: "What are the shipping options?", answer: "We offer standard, expedited, and express shipping options. Standard shipping is free for orders over $50." },
  { question: "What is your return policy?", answer: "You can return any item within 30 days of purchase for a full refund or exchange. The item must be in its original condition." },
  { question: "How do I track my order?", answer: "Once your order is shipped, you will receive an email with a tracking number and a link to the carrier's website." },
  { question: "Do you ship internationally?", answer: "Yes, we ship to over 100 countries. International shipping rates and times vary by destination." }
];

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full text-left py-4 px-2 flex justify-between items-center focus:outline-none">
        <span className="text-lg font-medium text-gray-800">{question}</span>
        <span className="transform transition-transform duration-300">{isOpen ? '-' : '+'}</span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <p className="p-4 text-gray-600 bg-gray-50">{answer}</p>
      </div>
    </div>
  );
};

const FAQPage = () => {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-8">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqData.map((faq, index) => (
          <AccordionItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

export default FAQPage;