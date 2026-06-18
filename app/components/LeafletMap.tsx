"use client";

import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMapEvents,
    Tooltip 
} from "react-leaflet";
import { useState } from "react";
import L from "leaflet";
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export interface Location{
    village?: string;
    municipality?: string;
    county?: string;
    province?: string;
    distance: number;
}

type LeafletMapProps = {
    onSelect: (
        position: [number, number],
        address: Location
    ) => void;
};

const shopPosition: [number, number] = [
    17.5243397,
    104.4896309,
];

function LocationMarkers({
    onSelect,
}: LeafletMapProps) {

    const [position, setPosition] =
        useState<[number, number] | null>(null);

    const [address, setAddress] =useState<Location>();

    type Postitions = (pos: [number, number]) => number;

    useMapEvents({
        async click(e) {

            const lat = e.latlng.lat;
            const lng = e.latlng.lng;

            const pos: [number, number] = [lat, lng];

            setPosition(pos);

            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
                );

                const data = await res.json();

                const addr: Location = data.address || "";

                const distance: number = DistanceFn(pos)

                addr.distance = distance

                setAddress(addr)
                onSelect(pos, addr);

            } catch (err) {
                console.error(err);
            }
        },
    });

    const DistanceFn: Postitions = (pos) => {
        const distance = L.latLng(pos)
            .distanceTo(L.latLng(shopPosition));
        const result = distance.toFixed(3);
        return Number(result)
    }

    return position ? (
        <Marker position={position}>
            <Popup>
                <div>
                    <strong>ที่อยู่</strong>
                    <br />
                    {address?.municipality || "กำลังค้นหา..."}
                </div>
            </Popup>
        </Marker>
    ) : null;
}

function LocationshopPosition(){
    return (
        <Marker position={shopPosition}>
           <Tooltip permanent direction="left">
            🍜 ร้านอาหาร
        </Tooltip>
        <Popup>
            🍜 ร้านอาหาร
        </Popup>
        
        </Marker>
    )
}

export default function LeafletMap({
        onSelect,
    }: LeafletMapProps) {
    return (
        <div>
            <MapContainer
                center={[17.526440328426848, 104.48920726776124]}
                zoom={17}
                 style={{
                    height: "500px",
                    width: "100%",
                    borderRadius: "15px",
                }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="© OpenStreetMap contributors"
                />
                <LocationshopPosition/>
                <LocationMarkers onSelect={onSelect} />
            </MapContainer>

            <p style={{ marginTop: "10px" }}>
                คลิกบนแผนที่เพื่อเลือกตำแหน่งจัดส่ง
            </p>
        </div>
    );
}