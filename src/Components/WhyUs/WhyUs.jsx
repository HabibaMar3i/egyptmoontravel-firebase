import React from 'react'

export default function WhyUs() {
    return (
        <section class="text-center m-12">
            <h2 class="text-3xl font-semibold text-amber-500 mb-6" data-aos="fade-up">Why Travel with Us?</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div class="p-6 bg-gray-100 rounded-lg shadow-md" data-aos="flip-left">
                    <i class="fas fa-map-marked-alt text-amber-500 text-3xl mb-4"></i>
                    <h3 class="text-xl font-bold text-amber-500 mb-2">Personalized Itineraries</h3>
                    <p class="text-gray-600">Every trip is customized to suit your interests, pace, and preferences.</p>
                </div>
                <div class="p-6 bg-gray-100 rounded-lg shadow-md" data-aos="flip-left">
                    <i class="fas fa-crown text-amber-500 text-3xl mb-4"></i>
                    <h3 class="text-xl font-bold text-amber-500 mb-2">VIP Treatment</h3>
                    <p class="text-gray-600">From arrival to departure, experience unmatched care and attention.</p>
                </div>
                <div class="p-6 bg-gray-100 rounded-lg shadow-md" data-aos="flip-left">
                    <i class="fas fa-key text-amber-500 text-3xl mb-4"></i>
                    <h3 class="text-xl font-bold text-amber-500 mb-2">Exclusive Access</h3>
                    <p class="text-gray-600">Gain entry to sacred sites and hidden gems that are off-limits to most travelers.</p>
                </div>
                <div class="p-6 bg-gray-100 rounded-lg shadow-md" data-aos="flip-left">
                    <i class="fas fa-users text-amber-500 text-3xl mb-4"></i>
                    <h3 class="text-xl font-bold text-amber-500 mb-2">Local Expertise</h3>
                    <p class="text-gray-600">We provide insider knowledge and authentic cultural experiences.</p>
                </div>
            </div>
        </section>
    )
}
