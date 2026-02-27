import React from 'react';
import { Phone, UserRound } from 'lucide-react';

const Coordinators = () => {
    const coordinators = [
        {
            name: "Bharath Vaaj",
            phone: "+91 7010655426",
            rawPhone: "7010655426"
        },
        {
            name: "Kishore Raja",
            phone: "+91 9123510596",
            rawPhone: "9123510596"
        }
    ];

    return (
        <section className="animate-fade-in delay-500">
            <h2 className="section-title">Event Coordinators</h2>

            <div className="coordinators-grid">
                {coordinators.map((coord, idx) => (
                    <div key={idx} className="coordinator-card glass-panel">
                        <div className="coord-icon">
                            <UserRound size={32} />
                        </div>
                        <h3 className="coord-name">{coord.name}</h3>
                        <p className="coord-role">Tournament Director</p>
                        <a href={`tel:+91${coord.rawPhone}`} className="coord-phone">
                            <Phone size={16} />
                            {coord.phone}
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Coordinators;
