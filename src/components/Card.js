import React from 'react';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

const Card = (props) => {
    let review = props.review;
    return (
        <div className="relative flex flex-col items-center bg-white rounded-lg shadow-lg px-8 pt-16 pb-8 w-[350px] max-w-full mx-auto min-h-[350px]">
            {/* Profile Image with Overlap */}
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-10">
                <img
                    className="aspect-square rounded-full w-[100px] h-[100px] border-4 border-white shadow-md object-cover"
                    src={review.image}
                    alt={review.name}
                />
                <div className="w-[100px] h-[100px] bg-violet-500 rounded-full absolute top-0 left-0 -z-10 scale-110"></div>
            </div>
            {/* Name */}
            <div className="text-center mt-8">
                <p className="font-bold text-2xl capitalize text-gray-800">{review.name}</p>
            </div>
            {/* Job */}
            <div className="text-center mt-1">
                <p className="text-violet-400 uppercase text-sm font-semibold tracking-wide">{review.job}</p>
            </div>
            {/* Quote Icon */}
            <div className="text-violet-400 mx-auto mt-4 text-2xl">
                <FaQuoteLeft />
            </div>
            {/* Testimonial Text */}
            <div className="text-center mt-4 text-slate-500 text-base px-2">
                {review.text}
            </div>
            {/* Quote Icon */}
            <div className="text-violet-400 mx-auto mt-2 text-2xl">
                <FaQuoteRight />
            </div>
        </div>
    );
};

export default Card;