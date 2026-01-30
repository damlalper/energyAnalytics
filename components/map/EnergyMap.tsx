'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card, Spin, Alert } from 'antd';
import { RegionEnergySummary } from '@/types/energy';
import styles from './EnergyMap.module.scss';

interface EnergyMapProps {
  regionData: RegionEnergySummary[];
  selectedRegion?: string;
  onRegionClick?: (region: string) => void;
}

export default function EnergyMap({
  regionData,
  selectedRegion,
  onRegionClick,
}: EnergyMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;

    const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    
    if (!mapboxToken) {
      setError('Mapbox token is not configured. Please set NEXT_PUBLIC_MAPBOX_TOKEN environment variable.');
      setIsLoading(false);
      return;
    }

    mapboxgl.accessToken = mapboxToken;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-98.5795, 39.8283], // Center of USA
      zoom: 4,
    });

    map.current.on('load', () => {
      setIsLoading(false);
    });

    map.current.on('error', (e) => {
      setError(`Map error: ${e.error?.message || 'Unknown error'}`);
      setIsLoading(false);
    });

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  // Add heatmap layer
  useEffect(() => {
    if (!map.current || !regionData.length || isLoading) return;

    const mapInstance = map.current;

    // Prepare heatmap data
    const heatmapData = {
      type: 'FeatureCollection' as const,
      features: regionData.map(region => ({
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [region.coordinates.longitude, region.coordinates.latitude],
        },
        properties: {
          intensity: region.totalProduction / 1000, // Normalize for heatmap
          region: region.region,
        },
      })),
    };

    // Add heatmap source and layer
    if (mapInstance.getSource('energy-heatmap')) {
      (mapInstance.getSource('energy-heatmap') as mapboxgl.GeoJSONSource).setData(heatmapData);
    } else {
      mapInstance.addSource('energy-heatmap', {
        type: 'geojson',
        data: heatmapData,
      });

      mapInstance.addLayer({
        id: 'energy-heatmap-layer',
        type: 'heatmap',
        source: 'energy-heatmap',
        maxzoom: 9,
        paint: {
          'heatmap-weight': [
            'interpolate',
            ['linear'],
            ['get', 'intensity'],
            0, 0,
            1000, 1,
          ],
          'heatmap-intensity': [
            'interpolate',
            ['linear'],
            ['zoom'],
            0, 1,
            9, 3,
          ],
          'heatmap-color': [
            'interpolate',
            ['linear'],
            ['heatmap-density'],
            0, 'rgba(33, 102, 172, 0)',
            0.2, 'rgb(103, 169, 207)',
            0.4, 'rgb(209, 229, 240)',
            0.6, 'rgb(253, 219, 199)',
            0.8, 'rgb(239, 138, 98)',
            1, 'rgb(178, 24, 43)',
          ],
          'heatmap-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            0, 2,
            9, 20,
          ],
          'heatmap-opacity': [
            'interpolate',
            ['linear'],
            ['zoom'],
            7, 1,
            9, 0,
          ],
        },
      });
    }
  }, [regionData, isLoading]);

  // Add region fill layer
  useEffect(() => {
    if (!map.current || !regionData.length || isLoading) return;

    const mapInstance = map.current;

    // Prepare region fill data
    const regionFillData = {
      type: 'FeatureCollection' as const,
      features: regionData.map(region => ({
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [region.coordinates.longitude, region.coordinates.latitude],
        },
        properties: {
          region: region.region,
          production: region.totalProduction,
          renewablePercentage: region.renewablePercentage,
        },
      })),
    };

    // Add circle layer for regions
    if (mapInstance.getSource('energy-regions')) {
      (mapInstance.getSource('energy-regions') as mapboxgl.GeoJSONSource).setData(regionFillData);
    } else {
      mapInstance.addSource('energy-regions', {
        type: 'geojson',
        data: regionFillData,
      });

      mapInstance.addLayer({
        id: 'energy-regions-layer',
        type: 'circle',
        source: 'energy-regions',
        minzoom: 4,
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['get', 'production'],
            0, 5,
            10000, 30,
          ],
          'circle-color': [
            'interpolate',
            ['linear'],
            ['get', 'renewablePercentage'],
            0, '#d73027',
            25, '#f46d43',
            50, '#fdae61',
            75, '#abd9e9',
            100, '#4575b4',
          ],
          'circle-opacity': 0.7,
          'circle-stroke-width': 2,
          'circle-stroke-color': '#fff',
        },
      });

      // Add click handler
      mapInstance.on('click', 'energy-regions-layer', (e) => {
        if (e.features && e.features[0] && onRegionClick) {
          const region = e.features[0].properties?.region;
          if (region) {
            onRegionClick(region);
          }
        }
      });

      // Change cursor on hover
      mapInstance.on('mouseenter', 'energy-regions-layer', () => {
        mapInstance.getCanvas().style.cursor = 'pointer';
      });

      mapInstance.on('mouseleave', 'energy-regions-layer', () => {
        mapInstance.getCanvas().style.cursor = '';
      });
    }
  }, [regionData, isLoading, onRegionClick]);

  // Highlight selected region
  useEffect(() => {
    if (!map.current || !map.current.getLayer('energy-regions-layer')) return;

    const mapInstance = map.current;

    if (selectedRegion) {
      // Highlight selected region with different stroke
      mapInstance.setPaintProperty('energy-regions-layer', 'circle-stroke-width', [
        'case',
        ['==', ['get', 'region'], selectedRegion],
        4,
        2,
      ]);
      mapInstance.setPaintProperty('energy-regions-layer', 'circle-stroke-color', [
        'case',
        ['==', ['get', 'region'], selectedRegion],
        '#ffd700',
        '#fff',
      ]);
    } else {
      // Reset to default
      mapInstance.setPaintProperty('energy-regions-layer', 'circle-stroke-width', 2);
      mapInstance.setPaintProperty('energy-regions-layer', 'circle-stroke-color', '#fff');
    }
  }, [selectedRegion]);

  if (error) {
    return (
      <Card title="Geospatial Energy Map" className={styles.mapCard}>
        <Alert
          message="Map Error"
          description={error}
          type="error"
          showIcon
        />
      </Card>
    );
  }

  return (
    <Card title="Geospatial Energy Map" className={styles.mapCard}>
      {isLoading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <div ref={mapContainer} className={styles.mapContainer} />
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={styles.legendColor} style={{ background: '#d73027' }} />
          <span>0-25% Renewable</span>
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendColor} style={{ background: '#fdae61' }} />
          <span>25-50% Renewable</span>
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendColor} style={{ background: '#abd9e9' }} />
          <span>50-75% Renewable</span>
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendColor} style={{ background: '#4575b4' }} />
          <span>75-100% Renewable</span>
        </div>
      </div>
    </Card>
  );
}
