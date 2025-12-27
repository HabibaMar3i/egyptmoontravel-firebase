import { useEffect, useState } from "react";

const FAQAccordion = () => {
    
    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

       // Preload the background image
        useEffect(() => {
            const preloadImage = new Image();
            preloadImage.src = 'https://i.imgur.com/aJ1b8Eh.jpeg'; // replace with your background image URL
        }, []);

    const faqs = [
        {
            question: "How safe is Egypt?",
            answer:
                "Egypt, with its rich history and vibrant culture, is generally considered a safe destination for travellers. While occasional security concerns may arise, particularly in regions near border areas or in areas experiencing political unrest, popular tourist destinations such as Cairo, Luxor, and Aswan remain relatively safe for visitors. As with any travel destination, it's essential to stay informed about current events and follow local news and advisories. Hatem and Noha have their finger on the pulse and your safety is always paramount. As with any destinations, travellers should exercise caution with their belongings to prevent petty theft, particularly in crowded tourist areas- it is more the other tourists who are the pick pockets, not the locals. Overall, millions of visitors explore Egypt each year without incident, making it a compelling and rewarding destination for those eager to uncover its ancient wonders and modern marvels.",
        },
        {
            question: "I am a single woman, am I safe?",
            answer:
                "For single women traveling in Egypt, it's essential to be mindful of cultural norms and take necessary precautions to ensure a safe and enjoyable experience. It's advisable to dress modestly and respect local customs, particularly in more conservative areas. Solo female travellers may encounter some unwanted attention or harassment, particularly in crowded tourist areas, so remaining vigilant and assertive is crucial. It is also important not to wander off and remain part of the group. And remember Hatem and Noha are a family-run business. The guides and tour leaders are always of great assistance and support you as they would their sister.",
        },
        {
            question: "What should I wear when visiting Egypt?",
            answer:
                "It's recommended to dress modestly, especially when visiting religious sites. Lightweight and breathable clothing is ideal due to Egypt's hot climate. Though be aware you are in the desert and temperature can drop suddenly at night as well as be quite cold in the morning. Layers are best. As is a warm jacket for cold evenings and early mornings.",
        },
        {
            question: "Do I need a visa to visit Egypt?",
            answer:
                "Most travellers to Egypt require a visa, which can be obtained upon arrival at the airport or in advance online or from an Egyptian consulate or embassy.",
        },
        {
            question: "What vaccinations do I need before traveling to Egypt?",
            answer:
                "While no vaccinations are mandatory for entry into Egypt, it's advisable to be up-to-date on routine vaccinations and consider vaccinations for diseases such as hepatitis A and typhoid.",
        },
        {
            question: "What currency is used in Egypt, and can I use credit cards?",
            answer:
                "The official currency of Egypt is the Egyptian pound (EGP). While credit cards are widely accepted in hotels, restaurants, and larger shops, it's recommended to carry cash, especially when visiting more remote areas or smaller establishments. Egyptian pound is easily available through ATM in hotels and at the airport. Though we recommend you only get out what it is you need as it is difficult to exchange back to your local currency after your trip. It is best to also bring USD, especially for optional extras. You can also tip with USD and most vendors accept USD as cash.",
        },
        {
            question: "What power adaptors do I need for Egypt?",
            answer: "Adaptor type C, F 220V. The same as the European 2-prong power cords.",
        },
        {
            question: "What is the accommodation like?",
            answer:
                "We recommend 5-star Egyptian accommodation and secure these with our suppliers. Why? Sightseeing in Egypt is exhausting and remember you are visiting a developing country, you will be seeking a sanctuary to reflect as well as wash off the sand of the Sahara at the end of the day. For discerning travellers seeking the pinnacle of luxury, you will find solace and splendour in the country's opulent 5-star accommodations we can source for you. From the palatial grandeur of Cairo's prestigious hotels, where every corner whispers of regal charm and modern sophistication, to the serene oasis of luxury resorts nestled along the shores of the Red Sea, each establishment we choose for you offers a symphony of impeccable service, exquisite amenities, and unparalleled comfort. A stay in one of Egypt's 5-star accommodations is a lavish immersion into a realm where luxury knows no bounds, and every moment is a celebration of refined indulgence.",
        },
        {
            question: "What is the best time of year to visit Egypt?",
            answer:
                "The best time to visit Egypt is during the cooler months of October to April when temperatures are more comfortable for sightseeing and outdoor activities. However, this is also the peak tourist season, so expect larger crowds and higher prices.",
        },
        {
            question: "Is it safe to drink tap water in Egypt?",
            answer:
                "It's not recommended to drink tap water in Egypt due to the risk of contamination. Stick to bottled water, even when cleaning your teeth, which is widely available and affordable.",
        },
        {
            question: "What are the must-visit attractions in Egypt?",
            answer:
                "Some of the must-visit attractions in Egypt include the Pyramids of Giza, the Sphinx, Luxor Temple, Karnak Temple, Valley of the Kings, Abu Simbel and the new modern wonder of the world, the GEM museum. The list is endless, have a chat with us about how much time you have and what you wish to see and do while you're here.",
        },
        {
            question: "Can I haggle when shopping in Egypt?",
            answer:
                "Yes, haggling is a common practice in Egyptian markets (souks). Don't hesitate to negotiate, but remember to do so respectfully and with a smile. And if you agree on a price, it is a gentleman's agreement, and you have made the purchase and will honor that price.",
        },
        {
            question: "What is the etiquette for visiting mosques in Egypt?",
            answer:
                "Visitors to mosques should dress modestly and remove their shoes before entering. Women are usually required to cover their heads with a scarf.",
        },
        {
            question: "Are there any cultural customs I should be aware of in Egypt?",
            answer:
                "Yes, it's essential to respect local customs and traditions. Avoid public displays of affection, especially outside of tourist areas, and ask for permission before taking photos of people, especially women and children.",
        },
        {
            question: "Can I bring children?",
            answer:
                "Yes, we have catered for all age groups, from babes in arms to 100+! We will talk with you regarding your group, the age of children, as well as the pace at which you expect to travel with them and offer suggestions to make the most out of your time here.",
        },
        {
            question: "What medication should I bring?",
            answer:
                "Any prescription medication or medication you think you may need, please pack and bring with you in your carry-on case. We suggest packing 20% more than you need 'just in case.' We also suggest anti-nausea and anti-diarrhea medication. If you have the right medication immediately, then 'funny tummy' is not an issue, and you can enjoy everything Egypt has to offer.",
        },
        {
            question: "Can I or my group add additional days to get over jet lag?",
            answer:
                "Of course! If any of your travel group wish to arrive a day or two early to get over jet lag, we can arrange that for an additional, nominal charge for those extra accommodation nights and VIP meet, greet, and transfer out of tour time. We suggest if people arrive early to relax and enjoy the facilities of your chosen start hotel.",
        },
        {
            question: "Do you cater for limited mobility?",
            answer:
                "Yes, if you have someone in your group with limited mobility, we can request mobility aid rooms. We can discuss your requirements and make suggestions regarding the tour so they can still enjoy themselves. Major cities like Cairo and Alexandria have made strides in improving accessibility, but accessibility remains a significant issue in many parts of the country, particularly in older areas with narrow streets and historical sites.",
        },
        {
            question: "Can I pet and feed the animals?",
            answer:
                "While the allure of interacting with animals in Egypt may be tempting, it's crucial to resist the urge to feed or pet them. Many animals, such as stray cats and dogs, may carry diseases or parasites. Feeding wild animals can disrupt their natural foraging behaviors and lead to dependency on handouts, which can harm their well-being and local ecosystems.",
        },
        {
            question: "Is drinking alcohol allowed?",
            answer:
                "In Egypt, the availability of alcohol is somewhat restricted due to cultural and religious factors. Alcohol is typically served in hotels and tourist-oriented establishments, but may not be as readily available in local or rural areas. Public intoxication is frowned upon, and it's important to respect local customs and laws regarding alcohol consumption.",
        },
    ];

    return (
        <>
           <div
                className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url('https://i.imgur.com/aJ1b8Eh.jpeg')` }}
            >
                <h1 className="text-4xl font-bold text-amber-500 z-10" data-aos="fade-up">FAQs</h1>
            </div>
            <div className="p-8">
                <div id="accordion-collapse">
                    {faqs.map((faq, index) => (
                        <div key={index}>
                            <h2 id={`accordion-collapse-heading-${index}`}>
                                <button
                                    type="button"
                                    className="flex items-center justify-between w-full p-5 font-medium text-gray-500 border border-b-0 border-gray-200 rounded-t-xl focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    onClick={() => toggleAccordion(index)}
                                    aria-expanded={openIndex === index}
                                    aria-controls={`accordion-collapse-body-${index}`}
                                >
                                    <span>{faq.question}</span>
                                    <svg
                                        className={`w-6 h-6 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""}`}
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </button>
                            </h2>
                            {openIndex === index && (
                                <div
                                    id={`accordion-collapse-body-${index}`}
                                    className="p-5 font-light text-gray-500 border border-t-0 border-gray-200 dark:border-gray-700 dark:text-gray-400"
                                >
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default FAQAccordion;
