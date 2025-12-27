import React, { useState, useEffect } from 'react';

const testimonials = [
    {
        text: `Traveling through Egypt with Hatem and Noha Aly is nothing short of life-changing! Their tours unlock a unique and intimate perspective of these ancient lands, making history come alive in the most magical way. Noha’s profound knowledge transports you back in time, painting vivid pictures of a thriving Ancient Egypt that feels as real as the sand beneath your feet. Every temple, every story, every moment felt like stepping into the heartbeat of a civilization that still whispers its wisdom to those who truly listen. And Hatem and Noha’s warmth is unparalleled—they welcome you like long-lost family, wrapping you in their love for this awe-inspiring land. I’ve been privileged to journey with them twice, and each time felt like a dream come true. I can’t wait to embark on another adventure with these incredible guides!`,
        author: "Marissa Bailey - Orlando, FL, USA",
    },
    {
        text: `Hatem and Noha were our wonderful knowledgeable guides on a life-changing journey through Egypt in Feb 2020. Hatem and Noha created a beautiful container of love, kindness, care, and protection for our group wherever we went. They took charge when needed to keep the group moving, learning, and cared for. I learned much about Egypt and myself on this amazing journey and Hatem and Noha were a big reason for that. In addition, I was alone on my way to Cairo airport in a huge rainstorm/flood at the end of the tour, and Noha was on the other end of the phone making sure I had special assistance to make my flight. They went the extra mile always, but most importantly, it was their loving energy protecting the group that I most appreciated and will not forget.`,
        author: "Caroline H",
    },
    {
        text: `If i think back of our Egypt journey through this sacred land...i get a big smile on my face, a warm feeling in my heart. 

It was not only a coming home in an amazing ancient culture...it was also the welcoming, kind hearts of Noha and Hatem. They arranged our visits on fantastic times in the Temples and took so great care of us with their crew on the boat. Thanks `,
        author: "Dominique",
    },
    {
        text: `We are so blessed to have Egyptologist Noha Aly and her husband Hatem Aly, Tour Leader Extraordinaire, at the helm for our trips to Egypt. This beautiful couple have been welcoming sacred travelers to Egypt for two decades with their devotion and love alongside their considerable skills and talents. 
Noha brings with her a deep understanding of the spiritual side of the Egyptian mysteries and her extensive knowledge of how ancient Egyptians understood the world through their relationship to the stars. Having her as our guide always allows us to go deeply into the miracles and mystery of ancient Egypt.
Hatem is a wizard at planning and execution and will make sure our entire trip is seamless from the first moment to the last. He handles any challenge with grace and ease. His heart of service and cheerful demeanor makes each trip memorable. 
Together Noha and Hatem are my trusted team for all my sacred travel tours. I look forward to the next time they will welcome us to their beloved Egypt!`,
        author: "Dr. Rima Bonario"
    },
    {
        text:`Hatem and Noha's complete and utter dedication to creating a top-quality experience, above and beyond anything ordinary, must be the kindling for the extraordinary magic that constantly ensues under their exceptional care - they are a phenomenon to be experienced. I am at a loss to express what they make possible while making it look effortless - that is a different level of mastery. It doesn’t hurt that they seem to know everyone, are well loved and respected, and can open all doors.`,
        author: "Killu",
    },
    {
        text:`Noha is truly a master in her craft as an Egyptologist and retreat curator. I had the honor of joining one of her retreats, and it was an experience that profoundly changed my life. Noha and her husband, Hatem, have created something extraordinary—each aspect of the retreat was meticulously curated, offering access to spaces and experiences that are completely one-of-a-kind.

What sets Noha apart is her deep knowledge and expertise and her immense kindness, openness, and genuine care for your well-being. She takes you on a journey that is not just historical but spiritual, emotional, and transformative. Through her guidance, I gained a profound understanding of Egypt’s history, its connection to the mystery schools, and the spiritual wisdom of the ancient Egyptians—all of which she skillfully integrates into how we live today.

Noha is an incredible professional—kind, patient, and deeply understanding. Her retreats go far beyond typical travel experiences; they are a gateway to healing, learning, and expanding your soul. I can confidently say I would only return to Egypt with Noha.

If you seek a life-changing, profoundly enriching journey, look no further than Noha and her retreats. She will take you to Egypt and into the depths of your heart and spirit.`,
        author: "Marissa",
    },
    {
        text:`Hatem and Noha open all conceivable doors, visible and invisible and do it with mastery, ease and grace. Ultraprofessional, dedicated to top quality, and beyond capable of consistently creating extraordinary experiences. Don't look anywhere else.`,
        author: "Killu",
    },
    {
        text:`Our trip to Egypt with Noha and Hatem was truly life-changing. Noha's deep knowledge as an Egyptologist brought ancient temples, the pyramids, and the rich history of Egypt to life in ways that were astonishing and unforgettable. Hatem’s remarkable ability to plan and execute every detail seamlessly made the journey effortless and enjoyable. Traveling so far from home initially felt nerve-racking, but the entire time I felt completely safe in their care. Together, they created an experience that felt more like being cared for by family than just having tour guides. Every need was anticipated, every moment thoughtfully planned, and their passion and dedication were palpable throughout. This wasn’t just a trip; it was an unforgettable adventure we’ll treasure forever.`,
        author: "Chelsea Szabo",
    }
];

const preloadedBackgroundImage = 'https://i.imgur.com/ymPU4Uc.jpeg';

const TestimonialsCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000); // Change 5000 to your desired interval in milliseconds

        return () => clearInterval(intervalId);
    }, []);

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    if (testimonials.length === 0) {
        return <div>No testimonials available.</div>;
    }

    const currentTestimonial = testimonials[activeIndex];

    return (
        <div
            className="relative bg-cover bg-no-repeat bg-center h-auto shadow-lg overflow-x-hidden py-8"
            style={{ backgroundImage: `url(${preloadedBackgroundImage})` }}
        >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center" data-aos="fade-left">
                Our Testimonials
            </h2>
            <div className="rounded-lg shadow-lg bg-white max-w-4xl mx-auto h-auto p-4">
                <p className="text-lg font-medium text-gray-800 italic">
                    "{currentTestimonial.text}"
                </p>
                <p className="mt-4 text-sm font-semibold text-amber-500 text-center">
                    - {currentTestimonial.author}
                </p>

                <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-between">
                    <button
                        onClick={handlePrev}
                        className="rounded-full bg-gray-200 hover:bg-gray-300 focus:outline-none transition-all duration-200 ease-in-out"
                        aria-label="Previous Testimonial"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={handleNext}
                        className="rounded-full bg-gray-200 hover:bg-gray-300 focus:outline-none transition-all duration-200 ease-in-out"
                        aria-label="Next Testimonial"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TestimonialsCarousel;
