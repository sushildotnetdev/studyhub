import Highcharts from "highcharts";
import HighchartsReactOriginal from "highcharts-react-official";
import "highcharts/modules/map";
import "highcharts/modules/tiledwebmap";
import { useMemo } from "react";

const HighchartsReact =
  HighchartsReactOriginal?.default || HighchartsReactOriginal;

function SiteMap({
  sites = [],
  selectedIds = [],
  activeSiteId
}) {
  const mapPoints = sites.map((site) => ({
    id: site.id,
    name: site.name,
    lat: site.lat,
    lon: site.lng,
    siteData: site,
    color:
      site.id === activeSiteId
        ? "#52c41a" // active (green)
        : selectedIds.includes(site.id)
        ? "#ff4d4f" // selected
        : "#1677ff", // default
  }));

  function getMapCenter(sites) {
  if (!sites.length) return { lat: 20, lon: 0 }; 

  const total = sites.reduce(
    (acc, s) => {
      acc.lat += s.lat;
      acc.lon += s.lng;
      return acc;
    },
    { lat: 0, lon: 0 }
  );

  return {
    lat: total.lat / sites.length,
    lon: total.lon / sites.length,
  };
}

const center = getMapCenter(sites);
 const options = useMemo(() => ({
  chart: {
    margin: 0,
  },

  mapNavigation: {
    enabled: true,
    enableMouseWheelZoom: true,
  },

  mapView: {
    center: [center.lon, center.lat],
    zoom: 5,
  },

  tooltip: {
    useHTML: true,
    formatter: function () {
      const site = this.point.siteData;
      return `
        <div>
          <b>${site.name}</b><br/>
          ${site.city}, ${site.state}<br/>
          ${site.siteType} | ${site.trialCount} trials<br/>
          Sponsor: ${site.sponsor}
        </div>
      `;
    },
  },

  series: [
    {
      type: "tiledwebmap",
      provider: { type: "OpenStreetMap" },
      showInLegend: false,
    },
    {
      type: "mappoint",
      data: mapPoints,
    },
  ],
}), [mapPoints, center]);

  return (
    <div style={{ height: "600px", width: "100%" }}>
      <HighchartsReact
        highcharts={Highcharts}
        constructorType="mapChart"
        options={options}
        containerProps={{ style: { height: "100%", width: "100%" } }} 
      />
    </div>
  );
}

export default SiteMap;
