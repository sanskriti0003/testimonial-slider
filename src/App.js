import React from "react";
import reviews from "./data";
import Testimonial from './components/Testimonial';

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gray-200 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Our Testimonials</h1>
        <div className="mx-auto w-32 h-1 bg-violet-400 rounded mb-2"></div>
      </div>
      <Testimonial reviews={reviews} />
    </div>
  );
}

export default App;
