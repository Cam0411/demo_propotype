
import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
    rating: number;
    maxRating?: number;
}

const Rating: React.FC<RatingProps> = ({ rating, maxRating = 5 }) => {
    return (
        <div className="flex items-center">
            {[...Array(maxRating)].map((_, i) => {
                const starValue = i + 1;
                return (
                    <Star
                        key={i}
                        size={14}
                        className={starValue <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                    />
                );
            })}
        </div>
    );
};

export default Rating;
