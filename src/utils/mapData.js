export const countryMapData = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { 'hc-key': 'united-states', name: 'United States' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[-128, 26], [-66, 26], [-66, 50], [-128, 50], [-128, 26]]],
      },
    },
    {
      type: 'Feature',
      properties: { 'hc-key': 'brazil', name: 'Brazil' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[-75, -35], [-35, -35], [-35, 6], [-75, 6], [-75, -35]]],
      },
    },
    {
      type: 'Feature',
      properties: { 'hc-key': 'germany', name: 'Germany' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[5, 47], [16, 47], [16, 55], [5, 55], [5, 47]]],
      },
    },
    {
      type: 'Feature',
      properties: { 'hc-key': 'india', name: 'India' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[68, 7], [92, 7], [92, 36], [68, 36], [68, 7]]],
      },
    },
    {
      type: 'Feature',
      properties: { 'hc-key': 'japan', name: 'Japan' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[130, 30], [146, 30], [146, 45], [130, 45], [130, 30]]],
      },
    },
    {
      type: 'Feature',
      properties: { 'hc-key': 'australia', name: 'Australia' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[112, -43], [154, -43], [154, -10], [112, -10], [112, -43]]],
      },
    },
  ],
}

export const countryKeyByName = {
  India: 'india',
  'United States': 'united-states',
  Germany: 'germany',
  Brazil: 'brazil',
  Japan: 'japan',
  Australia: 'australia',
}
