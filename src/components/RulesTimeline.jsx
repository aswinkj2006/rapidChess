import React from 'react';
import { Monitor, Trophy, Users, ShieldAlert, Clock } from 'lucide-react';

const RulesTimeline = () => {
    const phases = [
        {
            id: 1,
            name: "Orientation & Pairing",
            duration: "15 Minutes",
            icon: <Users size={20} className="text-accent" />,
            bullets: [
                "Brief explanation of tournament rules and structure",
                "Instructions regarding fair play policies",
                "Verification of participants",
                "Online pairing setup on Chess.com"
            ]
        },
        {
            id: 2,
            name: "Swiss Round (Online)",
            duration: "1 Hour",
            platform: "Chess.com",
            icon: <Monitor size={20} className="text-accent" />,
            bullets: [
                "The tournament will follow the Swiss System format",
                "All registered participants will compete",
                "Multiple rounds will be conducted within the allotted time",
                "Based on final standings, the top 20%–25% of players will qualify",
                "Chess.com Fair Play regulations will be strictly enforced"
            ]
        },
        {
            id: 3,
            name: "Knockout Stage (Offline)",
            duration: "1 Hour 30 Minutes",
            mode: "Over-the-Board",
            icon: <ShieldAlert size={20} className="text-accent" />,
            bullets: [
                "Qualified players from Phase 2 will compete in knockout format",
                "Matches will be conducted using standard chess boards and clocks",
                "Winners of each round advance to the next stage",
                "The knockout stage will continue until 4 players remain"
            ]
        },
        {
            id: 4,
            name: "Final Round – Top 4 (Offline)",
            duration: "1 Hour",
            icon: <Trophy size={20} className="text-accent" />,
            bullets: [
                "The final 4 players will compete for 1st, 2nd, and 3rd positions",
                "Matches will follow a playoff/knockout format",
                "Final standings will be determined based on match outcomes"
            ]
        }
    ];

    return (
        <section className="animate-fade-in delay-400">
            <h2 className="section-title">Tournament Rules</h2>

            <div className="rules-container">
                {phases.map((phase) => (
                    <div key={phase.id} className="phase-card glass-panel">
                        <div className="phase-header">
                            <div className="phase-title-group">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-accent font-accent font-bold tracking-widest text-sm uppercase">Phase {phase.id}</span>
                                </div>
                                <h3>{phase.name}</h3>
                                {phase.mode && <div className="phase-subtitle">{phase.mode}</div>}
                            </div>

                            <div className="phase-meta">
                                <div className="meta-badge">
                                    <Clock size={14} />
                                    <span>{phase.duration}</span>
                                </div>
                                {phase.platform && (
                                    <div className="meta-badge" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                                        <Monitor size={14} />
                                        <span>{phase.platform}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="phase-content">
                            <ul>
                                {phase.bullets.map((bullet, idx) => (
                                    <li key={idx}>{bullet}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RulesTimeline;
