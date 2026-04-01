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
            className={`p-8 flex items-center justify-center rounded-2xl ${className}`}
            style={{ height: heightStyle }}
        >
            <div className="text-center max-w-2xl">
                {/* Image */}
                <img
                    src={noData}
                    alt="No Data"
                    className="w-44 h-44 mx-auto mb-6 rounded-[30%] object-cover"
                />

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3 tracking-wide">
                    No data available in <strong className="font-bold">{moduleName}</strong>
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    We're not seeing any records at the moment. Try adjusting your filters,
                    or check back later once new data is available.
                </p>
            </div>
        </div>
    );
};

export default NoDataFound; 