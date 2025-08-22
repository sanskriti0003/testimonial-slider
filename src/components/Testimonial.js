import React, { useState } from 'react';
import Card from './Card';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Testimonial = (props) => {
    let reviews = props.reviews;
    const [index, setIndex] = useState(0);

    function checkNumber(number) {
        if (number < 0) {
            return reviews.length - 1;
        }
        if (number >= reviews.length) {
            return 0;
        }
        return number;
    }

    function prevReview() {
        setIndex((prevIndex) => checkNumber(prevIndex - 1));
    }

    function nextReview() {
        setIndex((prevIndex) => checkNumber(prevIndex + 1));
    }

    function surpriseMe() {
        let randomIndex = Math.floor(Math.random() * reviews.length);
        while (randomIndex === index && reviews.length > 1) {
            randomIndex = Math.floor(Math.random() * reviews.length);
        }
        setIndex(randomIndex);
    }

    return (
        <div className="flex flex-col items-center w-full">
            <Card review={reviews[index]} />
            <div className="flex justify-center text-3xl mt-6 gap-6 text-violet-400 font-bold">
                <button className='cursor-pointer hover:text-violet-500' onClick={prevReview}>
                    <FiChevronLeft />
                </button>
                <button className='cursor-pointer hover:text-violet-500' onClick={nextReview}>
                    <FiChevronRight />
                </button>
            </div>
            <button
                onClick={surpriseMe}
                className="mt-6 bg-violet-400 hover:bg-violet-500 transition-all duration-200 cursor-pointer px-10 py-2 rounded-md font-bold text-white text-lg w-56 mx-auto shadow"
            >
                Surprise Me
            </button>
        </div>
    )
}

export default Testimonial;