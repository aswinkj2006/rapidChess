import React from 'react';
import { Crown, Castle, ShieldPlus } from 'lucide-react';

const AnimatedBackground = () => {
    return (
        <div className="animated-background">
            {/* Floating Chess Pieces */}
            <div className="floating-piece piece-1">
                <Crown size={64} opacity={0.4} />
            </div>
            <div className="floating-piece piece-2">
                <Castle size={80} opacity={0.3} />
            </div>
            <div className="floating-piece piece-3">
                <ShieldPlus size={50} opacity={0.5} />
            </div>
            <div className="floating-piece piece-4">
                <Crown size={100} opacity={0.25} />
            </div>
            <div className="floating-piece piece-5">
                <Castle size={45} opacity={0.45} />
            </div>
            <div className="floating-piece piece-6">
                <ShieldPlus size={70} opacity={0.35} />
            </div>
        </div>
    );
};

export default AnimatedBackground;
