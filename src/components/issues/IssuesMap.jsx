// Ensure you have installed the mapping libraries by running:
// npm install leaflet react-leaflet
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';

function IssueMap({ issues }) {
    // Default center for the map (e.g., center of your city)
    // You can make this dynamic later
    const mapCenter = [23.7957, 86.4304]; // Example: Dhanbad, India

    return (
        <MapContainer
            center={mapCenter}
            zoom={13}
            scrollWheelZoom={false}
            style={{ height: '70vh', width: '100%', borderRadius: '8px' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {issues.map(issue => (
                <Marker key={issue.id} position={[issue.lat, issue.lon]}>
                    <Popup>
                        <strong>{issue.title}</strong>
                        <p>{issue.category}</p>
                        {/* You could add a Link here to a future IssueDetailPage */}
                        {/* <Link to={`/issue/${issue.id}`}>View Details</Link> */}
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}

export default IssueMap;

