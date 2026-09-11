import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const features = [
    'hospital', 'doctor', 'diagnosticCenter', 'bloodService',
    'fireService', 'policeStation', 'busService', 'trainService',
    'courierService', 'electricityOffice', 'municipalService', 'hotel',
    'restaurant', 'touristPlace', 'houseRental', 'property',
    'job', 'entrepreneur', 'marketRate', 'teacher',
    'product', 'category', 'banner', 'featured',
    'user', 'review'
];

const featuresDir = path.join(__dirname, 'features');
if (!fs.existsSync(featuresDir)) {
    fs.mkdirSync(featuresDir, { recursive: true });
}

features.forEach((feat) => {
    const featDir = path.join(featuresDir, feat);
    const dirs = ['components', 'pages', 'hooks', 'services', 'types'];
    
    dirs.forEach(d => {
        const sub = path.join(featDir, d);
        if (!fs.existsSync(sub)) fs.mkdirSync(sub, { recursive: true });
    });

    const titleCase = feat.charAt(0).toUpperCase() + feat.slice(1);

    // 1. Service (API Calls)
    const serviceContent = `/**
 * ${titleCase} API Service
 */
import apiClient from '../../services/apiClient';

export const get${titleCase}s = async () => {
    return await apiClient.get('/${feat}s');
};

export const get${titleCase}ById = async (id) => {
    return await apiClient.get(\`/${feat}s/\${id}\`);
};

export const create${titleCase} = async (data) => {
    return await apiClient.post('/${feat}s', data);
};
`;
    fs.writeFileSync(path.join(featDir, 'services', `${feat}Service.js`), serviceContent);

    // 2. Custom Hook
    const hookContent = `/**
 * Custom hook for ${titleCase} feature
 */
'use client';
import { useState, useEffect } from 'react';
import { get${titleCase}s } from '../services/${feat}Service';

export const use${titleCase}s = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        get${titleCase}s()
            .then(res => {
                if (isMounted) {
                    setData(res.data || []);
                    setLoading(false);
                }
            })
            .catch(err => {
                if (isMounted) {
                    setError(err);
                    setLoading(false);
                }
            });
        return () => { isMounted = false; };
    }, []);

    return { data, loading, error };
};
`;
    fs.writeFileSync(path.join(featDir, 'hooks', `use${titleCase}s.js`), hookContent);

    // 3. Component
    const compContent = `/**
 * ${titleCase} List Component built with Tailwind CSS & 3-Color Palette
 */
import React from 'react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import Badge from '../../../components/common/Badge';

export const ${titleCase}Card = ({ item }) => {
    return (
        <Card className="hover:border-brand-teal transition-all">
            <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-bold text-brand-black">{item.name || item.title || '${titleCase} Service'}</h4>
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

export default ${titleCase}Card;
`;
    fs.writeFileSync(path.join(featDir, 'components', `${titleCase}Card.jsx`), compContent);

    // 4. Page View
    const pageContent = `/**
 * ${titleCase} Feature Page Component
 */
'use client';
import React from 'react';
import { use${titleCase}s } from '../hooks/use${titleCase}s';
import ${titleCase}Card from '../components/${titleCase}Card';
import Loader from '../../../components/common/Loader';

export const ${titleCase}Page = () => {
    const { data, loading } = use${titleCase}s();

    if (loading) return <Loader message="Loading ${titleCase} directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">${titleCase} Services</h1>
                <p className="text-sm text-brand-muted">Find and contact ${feat} services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <${titleCase}Card key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default ${titleCase}Page;
`;
    fs.writeFileSync(path.join(featDir, 'pages', `${titleCase}Page.jsx`), pageContent);

    // 5. Types
    const typeContent = `/**
 * ${titleCase} Type Definition
 */
export const ${titleCase}Type = {
    id: 'string',
    name: 'string',
    phone: 'string',
    address: 'string'
};
`;
    fs.writeFileSync(path.join(featDir, 'types', `${feat}.types.js`), typeContent);
});

console.log(`Successfully generated ${features.length} client feature modules!`);
