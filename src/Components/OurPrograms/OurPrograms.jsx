import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProgramCard = ({ title, description, imageUrl }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 relative">
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
        <div className="p-6">
            <h3 className="text-xl text-gray-900 font-semibold text-center">{title}</h3>
            <p className="text-gray-600 mt-2">{description}</p>
        </div>
    </div>
);

const OurPrograms = () => {
    const programs = [
        {
            title: 'Aviation Department',
            description: 'Flight ticket booking.',
            imageUrl: 'https://images.unsplash.com/photo-1681829991216-a4f3a48f9ce0?q=80&w=2011&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            title: 'Outgoing Department',
            description: 'Trips to Paris, Istanbul, Bangkok, Lebanon, and Amsterdam.',
            imageUrl: 'https://images.unsplash.com/photo-1471874708433-acd480424946?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            title: 'Incoming Department',
            description: 'International tourism programs to visit Egypt.',
            imageUrl: 'https://i.imgur.com/j2t99sG.jpeg',
        },
        {
            title: 'Domestic Trips',
            description:
                'Trips within Egypt (Hurghada, Sharm, Siwa, St. Catherine, Dahab, Marsa Alam, and Nile Cruises between Luxor and Aswan).',
            imageUrl: 'https://i.imgur.com/IygWlJq.jpeg',
        },
        {
            title: 'Transportation Department',
            description:
                'Rental of all types of buses, microbuses, minibuses, limousines, and booking sleeping and Alexandria trains.',
            imageUrl: 'https://www.traveleg.com/media/k2/items/cache/5fd45095a868b007b05013834dba7a95_XL.jpg',
        },
        {
            title: 'Conference Department',
            description: '',
            imageUrl: 'https://top10cairo.com/wp-content/uploads/2024/05/Best-conference-venues-Egypt.webp',
        },
        {
            title: 'Religious Department',
            description: 'Hajj and Umrah services.',
            imageUrl: 'https://images.unsplash.com/photo-1693590614566-1d3ea9ef32f7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            title: 'Visa & Airport Assistance',
            description:
                'Issuing all available visas for Egyptians, especially for the USA, England, and Australia.',
            imageUrl: 'https://images.unsplash.com/photo-1541769740-098e80269166?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
    ];

    // Preload images
    useEffect(() => {
        // Preload program images
        programs.forEach((program) => {
            const img = new Image();
            img.src = program.imageUrl;
        });

        // Preload header image
        const headerImage = new Image();
        headerImage.src = 'https://i.imgur.com/GMWOp6C.jpeg';
    }, [programs]);

    return (
        <div className='bg-gray-100'>
            {/* Header Section */}
            <div
                className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url('https://i.imgur.com/GMWOp6C.jpeg')` }}
            >
                <h1 className="text-4xl font-bold text-white z-10" data-aos="fade-up">Our Programs</h1>
            </div>

            {/* Programs Grid */}
            <div className="max-w-7xl mx-auto px-4 py-10" id="programs">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programs.map((program, index) => (
                        <ProgramCard
                            key={index}
                            title={program.title}
                            description={program.description}
                            imageUrl={program.imageUrl}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OurPrograms;