/**
 * Featured List Component built with Tailwind CSS & 3-Color Palette
 */
import React from 'react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import Badge from '../../../components/common/Badge';

export const FeaturedCard = ({ item }) => {
    return (
        <Card className="hover:border-brand-teal transition-all">
            <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-bold text-brand-black">{item.name || item.title || 'Featured Service'}</h4>
                <Badge variant="teal">Verified</Badge>
            </div>
            <p className="text-sm text-brand-muted mb-4 line-clamp-2">
                {item.description || 'Verified smart city service listing in Dinajpur.'}
            </p>
            <div className="text-xs text-brand-black mb-4 space-y-1">
                <p>📍 Location: {item.address || 'Dinajpur City'}</p>
                <p>📞 Phone: <span className="font-semibold text-brand-teal">{item.phone || item.contactPhone || '01700-000000'}</span></p>
            </div>
            <Button variant="outline" className="w-full">View Details</Button>
        </Card>
    );
};

export default FeaturedCard;
