"use client";

import { useState } from "react";

import PipImageModal from "@/components/pipboy/PipImageModal";
import PipMap from "@/components/pipboy/PipMap";
import MapControls from "@/components/pipboy/MapControls";
import MapLocationDetails from "@/components/pipboy/MapLocationDetails";
import { type Location } from "@/lib/map-data";

const NEW_VEGAS_LOCATION_ID = "new-vegas";

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location);

    // 如果是 New Vegas，打开模态框
    if (location.id === NEW_VEGAS_LOCATION_ID) {
      setIsModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 h-full">
      <h1 className="text-2xl font-bold tracking-wider text-pip-green">
        MAP // MOJAVE WASTELAND
      </h1>

      <div className="flex gap-4 md:h-[calc(100%-4rem)]">
        {/* 左侧地图区域 */}
        <div className="flex-1 border border-pip-green/20">
          <PipMap onLocationClick={handleLocationClick} />
        </div>

        {/* 右侧控制面板 */}
        <div className="flex flex-col gap-4 overflow-y-auto md:w-[300px]">
          <MapControls />
          <MapLocationDetails location={selectedLocation} />
        </div>
      </div>

      {/* New Vegas 地标模态框 */}
      <PipImageModal
        imageUrl="/new-vegas.webp"
        title="NEW VEGAS"
        description="战后废土的璀璨明珠，Mr.House 的领地。拥有著名的维加斯大道、各大赌场和豪华酒店，是莫哈维荒原最繁华的城市。"
        isOpen={isModalOpen}
        onClose={handleModalClose}
      />
    </div>
  );
}
