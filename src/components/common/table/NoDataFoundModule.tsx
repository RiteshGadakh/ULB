import { FC } from 'react';
import noData from '@assets/images/no-data-6.svg';

interface NoDataFoundProps {
    height?: number | string;
    moduleName: string;
    className?: string;
}

const NoDataFound: FC<NoDataFoundProps> = ({
    height = 'auto',
    moduleName,
    className = ''
}) => {
    const heightStyle = typeof height === 'number' ? `${height}px` : height;

    return (
        <div
            className={`p-8 flex items-center justify-center rounded-2xl group ${className}`}
            style={{ height: heightStyle }}
        >
            <div className="text-center max-w-2xl animate-fadeInUp">

                {/* Image */}
                <div className="relative mb-8 flex justify-center">
                    <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full scale-75 group-hover:scale-90 transition-all duration-700" />

                    <img
                        src={noData}
                        alt="No Data"
                        className="w-56 h-56 relative z-10 drop-shadow-xl animate-floatSlow group-hover:scale-105 transition-all duration-500"
                    />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-3 tracking-wide animate-textGlow bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                    No data available in <strong className="font-bold">{moduleName}</strong>
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed animate-fadeIn delay-200">
                    We're not seeing any records at the moment. Try adjusting your filters,
                    or check back later once new data is available.
                </p>
            </div>

            {/* Animations */}
            <style>
                {`
                @keyframes floatSlow {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-12px); }
                }

                @keyframes fadeInUp {
                    0% {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeIn {
                    0% { opacity: 0; }
                    100% { opacity: 1; }
                }

                @keyframes textGlow {
                    0% { filter: brightness(1); }
                    50% { filter: brightness(1.4); }
                    100% { filter: brightness(1); }
                }

                .animate-floatSlow {
                    animation: floatSlow 4s ease-in-out infinite;
                }

                .animate-fadeInUp {
                    animation: fadeInUp 0.6s ease forwards;
                }

                .animate-fadeIn {
                    animation: fadeIn 1s ease forwards;
                }

                .animate-textGlow {
                    animation: textGlow 3s ease-in-out infinite;
                }
                `}
            </style>
        </div>
    );
};

export default NoDataFound;