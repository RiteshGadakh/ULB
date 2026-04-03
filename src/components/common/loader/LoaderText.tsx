import React from 'react';

const ArcticLoader = () => {
    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#FFFFFF', // Pure White Background
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            overflow: 'hidden'
        }}>
            <style>
                {`
          @keyframes quantum-move {
            0%, 100% { transform: translate(0, 0) scale(1); filter: blur(0px); }
            25% { transform: translate(35px, -35px) scale(1.1); filter: blur(1px); }
            50% { transform: translate(0, -70px) scale(0.9); filter: blur(2px); }
            75% { transform: translate(-35px, -35px) scale(1.1); filter: blur(1px); }
          }

          @keyframes soft-glow {
            0%, 100% { opacity: 0.4; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.3); }
          }

          @keyframes text-reveal {
            0% { opacity: 0; letter-spacing: 2px; filter: blur(8px); }
            100% { opacity: 1; letter-spacing: 10px; filter: blur(0px); }
          }

          @keyframes line-slide {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}
            </style>

            {/* Ambient Background Depth - Soft Blue/Violet for White BG */}
            <div style={{
                position: 'absolute',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%)',
                animation: 'soft-glow 5s infinite alternate ease-in-out',
                pointerEvents: 'none'
            }} />

            {/* The 4-Dot Core */}
            <div style={{
                position: 'relative',
                width: '100px',
                height: '100px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                {/* Dot 1 - Deep Indigo */}
                <div style={{
                    position: 'absolute',
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#4F46E5',
                    borderRadius: '50%',
                    boxShadow: '0 4px 10px rgba(79, 70, 229, 0.2)',
                    animation: 'quantum-move 2.8s infinite ease-in-out'
                }} />

                {/* Dot 2 - Sky Blue */}
                <div style={{
                    position: 'absolute',
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#0EA5E9',
                    borderRadius: '50%',
                    boxShadow: '0 4px 10px rgba(14, 165, 233, 0.2)',
                    animation: 'quantum-move 2.8s infinite ease-in-out',
                    animationDelay: '-0.7s'
                }} />

                {/* Dot 3 - Rose Water */}
                <div style={{
                    position: 'absolute',
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#F472B6',
                    borderRadius: '50%',
                    boxShadow: '0 4px 10px rgba(244, 114, 182, 0.2)',
                    animation: 'quantum-move 2.8s infinite ease-in-out',
                    animationDelay: '-1.4s'
                }} />

                {/* Dot 4 - Slate Grey */}
                <div style={{
                    position: 'absolute',
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#64748B',
                    borderRadius: '50%',
                    boxShadow: '0 4px 10px rgba(100, 116, 139, 0.1)',
                    animation: 'quantum-move 2.8s infinite ease-in-out',
                    animationDelay: '-2.1s'
                }} />
            </div>

            {/* Modern UI Section */}
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <div style={{
                    color: '#1E293B', // Deep Slate instead of Pure Black
                    fontSize: '20px',
                    fontWeight: '300',
                    textTransform: 'uppercase',
                    animation: 'text-reveal 1.5s forwards cubic-bezier(0.16, 1, 0.3, 1)',
                    textIndent: '10px'
                }}>
                    ULB PATANA
                </div>

                {/* Minimalist Bar */}
                <div style={{
                    margin: '25px auto 0',
                    width: '140px',
                    height: '1px', // Thinner line for white BG elegance
                    backgroundColor: '#F1F5F9',
                    overflow: 'hidden',
                    position: 'relative'
                }}>
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '40px',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, #4F46E5, transparent)',
                        animation: 'line-slide 2s infinite linear'
                    }} />
                </div>

                <div style={{
                    marginTop: '15px',
                    fontSize: '10px',
                    color: '#94A3B8',
                    letterSpacing: '3px',
                    fontWeight: '500'
                }}>
                    LOADING INTERFACE
                </div>
            </div>
        </div>
    );
};

export default ArcticLoader;