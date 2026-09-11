import React from 'react';

export const Table = ({ headers = [], data = [], renderRow }) => {
    return (
        <div className="w-full overflow-x-auto border border-brand-border rounded-lg bg-white">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-brand-border bg-gray-50">
                        {headers.map((h, i) => (
                            <th key={i} className="py-3 px-4 text-xs font-bold text-brand-black uppercase tracking-wider">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={headers.length} className="py-8 text-center text-sm text-brand-muted">
                                No records found.
                            </td>
                        </tr>
                    ) : (
                        data.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                {renderRow(item, idx)}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
