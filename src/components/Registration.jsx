import React from 'react';
import { ExternalLink } from 'lucide-react';

const Registration = () => {
    return (
        <section className="registration-section animate-fade-in delay-500">
            <div className="registration-card glass-panel">
                <div className="registration-content">
                    <h2 className="registration-title">Ready to Make Your Move?</h2>
                    <p className="registration-desc">
                        Secure your spot in the Rapid Chess tournament today. Limited slots available!
                    </p>
                    <a
                        href="https://docs.google.com/forms/u/1/d/e/1FAIpQLSfcuXcn7lFSqHfIY47O9ZfjRrbsYwM6vajyVHl9AEXDKWGyeg/viewform"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="register-btn"
                    >
                        Register Now
                        <ExternalLink size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Registration;
