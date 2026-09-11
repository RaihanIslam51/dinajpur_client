'use client';
import React from 'react';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';

export const BusServiceCard = ({ item, onSelect }) => {
    const isAC = item.serviceType && (item.serviceType.toLowerCase().includes('ac') || item.serviceType.includes('এসি'));

    return (
        <Card className="hover:border-brand-teal transition-all flex flex-col justify-between h-full group">
            <div>
                {/* Header & Badges */}
                <div className="flex justify-between items-start gap-2 mb-3">
                    <div>
                        <Badge variant={isAC ? 'teal' : 'outline'}>
                            {isAC ? '⚡ AC Bus' : '🚌 Non-AC'}
                        </Badge>
                        <h4 className="text-lg font-bold text-brand-black mt-1 group-hover:text-brand-teal transition-colors leading-tight">
                            {item.name}
                        </h4>
                    </div>
                    <div className="text-right">
                        <span className="text-xl font-extrabold text-brand-teal">৳{item.fare || 0}</span>
                        <span className="text-[10px] text-brand-muted block">প্রতি সিট</span>
                    </div>
                </div>

                {/* Route Pill & End Points */}
                <div className="bg-gray-50 border border-brand-border rounded-md p-3 mb-4 text-xs">
                    <div className="flex items-center justify-between font-bold text-brand-black mb-1">
                        <span>🚩 {item.startPoint || 'দিনাজপুর'}</span>
                        <span className="text-brand-teal font-extrabold">⇄</span>
                        <span>🏁 {item.endPoint || 'ঢাকা'}</span>
                    </div>
                    <p className="text-[11px] text-brand-muted text-center font-medium">{item.route}</p>
                </div>

                {/* Schedules Badge List */}
                {Array.isArray(item.schedule) && item.schedule.length > 0 && (
                    <div className="mb-4">
                        <span className="text-[11px] text-brand-muted block mb-1">⏰ সময়সূচীসমূহ:</span>
                        <div className="flex flex-wrap gap-1.5">
                            {item.schedule.slice(0, 4).map((time, idx) => (
                                <span key={idx} className="bg-white border border-brand-teal text-brand-teal text-[11px] font-medium px-2 py-0.5 rounded">
                                    {time}
                                </span>
                            ))}
                            {item.schedule.length > 4 && (
                                <span className="text-[11px] text-brand-muted px-1">+{item.schedule.length - 4}</span>
                            )}
                        </div>
                    </div>
                )}

                {/* Counter & Vehicle Specs */}
                <div className="text-xs space-y-1 text-brand-black mb-4">
                    <p>📍 কাউন্টার: <span className="text-brand-muted">{item.address || 'দিনাজপুর বাস টার্মিনাল'}</span></p>
                    <p>📞 ফোন: <span className="font-semibold text-brand-teal">{item.phone || '01700-000000'}</span></p>
                </div>
            </div>

            {/* Action */}
            <button
                onClick={() => onSelect && onSelect(item)}
                className="w-full py-2 px-4 bg-white text-brand-teal border border-brand-teal rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors"
            >
                সময়সূচী ও বিস্তারিত দেখুন →
            </button>
        </Card>
    );
};

export default BusServiceCard;
