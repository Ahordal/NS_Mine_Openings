/**
 * ############################################################################
 * #  PROJECT: Nova Scotia Abandoned Mine Openings - Web Map                  #
 * #  COURSE:  CRTY1033 - Web Mapping                                         #
 * #  FILE:    script.js                                                      #
 * #  AUTHOR:  Alex Hordal                                                    #
 * #  DATE:    January 29, 2026                                               #
 * #  ----------------------------------------------------------------------  #
 * #  PURPOSE: This JavaScript file controls the interactive behaviour of the #
 * #  Nova Scotia Abandoned Mine Openings web map, including data loading,    #
   #  rendering, and user interface interactions.                             #
 * ############################################################################
 */


// Load required Esri modules

require([
    "esri/layers/GeoJSONLayer",
    "esri/PopupTemplate"

], function (GeoJSONLayer, PopupTemplate) {

    // Handle introductory modal close behaviour
    const modal = document.getElementById('welcome-modal');
    const closeButton = document.getElementById('closeButton');
    closeButton.onclick = function () {
        modal.style.display = 'none';
    };
    // Reference the ArcGIS map web component
    const arcgisMap = document.querySelector("arcgis-map");

    if (!arcgisMap) {
        console.error("arcgis-map element not found");
        return;
    }
    // Wait for the ArcGIS view to be fully initialized
    arcgisMap.addEventListener("arcgisViewReadyChange", () => {
        const view = arcgisMap.view;

        if (!view) return;
        // Set initial map view parameters
        view.center = [-62.5, 45.25];
        view.zoom = 7;
        // Define popup content for individual mine features
        const template = new PopupTemplate({
            title: "Mine Opening: {Name} {ShaftID}",

            content: [
                {
                    type: "text", 
                    text: "<b>Primary Commodity:</b> {Commodity}",
                },
                {
                    type: "fields",
                    fieldInfos: [
                        { fieldName: "Name", label: "Mine Name" },
                        { fieldName: "Opening_ty", label: "Opening Type" },
                        { fieldName: "County", label: "County" },
                        { fieldName: "Location", label: "Location" },
                        { fieldName: "LandOwner", label: "Land Owner" },
                        { fieldName: "Access", label: "Access" },
                        { fieldName: "Degree_Haz", label: "Degree of Hazard" },
                        { fieldName: "Escape_Pot", label: "Escape Potential" },
                        { fieldName: "OrigDepth", label: "Original Depth (m)" },
                        { fieldName: "OrigLength", label: "Original Length (m)" },
                        { fieldName: "OrigWidth", label: "Original Width (m)" },
                        { fieldName: "Lat_WM84dd", label: "Latitude (WGS 84)" },
                        { fieldName: "Lon_WM84dd", label: "Longitude (WGS 84)" },
                        { fieldName: "hotlink", label: "Reference Link" },
                    ],
                },
            ],
        });
        // Define unique-value renderer based on primary commodity
        const mainRenderer = {
            type: "unique-value",
            field: "Commodity",
            defaultSymbol: {
                type: "simple-marker",
                color: "#8e8e8e",
                size: 12,
                outline: { color: "#efefef", width: 1 },
            },
            uniqueValueInfos: [
                {
                    value: "Gold",
                    symbol: { type: "simple-marker", color: "#FFD700", size: 10 },
                },
                {
                    value: "Silver",
                    symbol: { type: "simple-marker", color: "#C0C0C0", size: 10 },
                },
                {
                    value: "Copper",
                    symbol: { type: "simple-marker", color: "#B87333", size: 10 },
                },
                {
                    value: "Coal",
                    symbol: { type: "simple-marker", color: "#2B2B2B", size: 10 },
                },
                {
                    value: "Iron",
                    symbol: { type: "simple-marker", color: "#8B0000", size: 10 },
                },
                {
                    value: "Lead",
                    symbol: { type: "simple-marker", color: "#5A5A5A", size: 10 },
                },
                {
                    value: "Zinc",
                    symbol: { type: "simple-marker", color: "#4F6D7A", size: 10 },
                },
                {
                    value: "Tin",
                    symbol: { type: "simple-marker", color: "#7F7F7F", size: 10 },
                },
                {
                    value: "Tungsten",
                    symbol: { type: "simple-marker", color: "#3D3D3D", size: 10 },
                },
                {
                    value: "Molybdenum",
                    symbol: { type: "simple-marker", color: "#6E7B8B", size: 10 },
                },
                {
                    value: "Antimony",
                    symbol: { type: "simple-marker", color: "#9E9E9E", size: 10 },
                },
                {
                    value: "Arsenic",
                    symbol: { type: "simple-marker", color: "#556B2F", size: 10 },
                },
                {
                    value: "Barite",
                    symbol: { type: "simple-marker", color: "#D2B48C", size: 10 },
                },
                {
                    value: "Fluorite",
                    symbol: { type: "simple-marker", color: "#8A2BE2", size: 10 },
                },
                {
                    value: "Graphite",
                    symbol: { type: "simple-marker", color: "#1C1C1C", size: 10 },
                },
                {
                    value: "Gypsum",
                    symbol: { type: "simple-marker", color: "#EEE8AA", size: 10 },
                },
                {
                    value: "Magnesium",
                    symbol: { type: "simple-marker", color: "#A9A9A9", size: 10 },
                },
                {
                    value: "Manganese",
                    symbol: { type: "simple-marker", color: "#7A3B2E", size: 10 },
                },
                {
                    value: "Mica",
                    symbol: { type: "simple-marker", color: "#F5DEB3", size: 10 },
                },
                {
                    value: "Quartz",
                    symbol: { type: "simple-marker", color: "#E6E6FA", size: 10 },
                },
                {
                    value: "Salt",
                    symbol: { type: "simple-marker", color: "#FFFFFF", size: 10 },
                },
                {
                    value: "Silica Sand",
                    symbol: { type: "simple-marker", color: "#F4A460", size: 10 },
                },
                {
                    value: "Strontium",
                    symbol: { type: "simple-marker", color: "#FFB6C1", size: 10 },
                },
                {
                    value: "Talc",
                    symbol: { type: "simple-marker", color: "#DCDCDC", size: 10 },
                },
                {
                    value: "Fireclay",
                    symbol: { type: "simple-marker", color: "#B22222", size: 10 },
                },
                {
                    value: "Oil Shale",
                    symbol: { type: "simple-marker", color: "#4B3621", size: 10 },
                },
                {
                    value: "No data available",
                    symbol: { type: "simple-marker", color: "#808080", size: 10 },
                },
            ],
        };
        // Define colour lookup for commodity aggregation
        const commodityData = {
            Gold: "#FFD700",
            Silver: "#C0C0C0",
            Copper: "#B87333",
            Coal: "#2B2B2B",
            Iron: "#8B0000",
            Lead: "#5A5A5A",
            Zinc: "#4F6D7A",
            Tin: "#7F7F7F",
            Tungsten: "#3D3D3D",
            Molybdenum: "#6E7B8B",
            Antimony: "#9E9E9E",
            Arsenic: "#556B2F",
            Barite: "#D2B48C",
            Fluorite: "#8A2BE2",
            Graphite: "#1C1C1C",
            Gypsum: "#EEE8AA",
            Magnesium: "#A9A9A9",
            Manganese: "#7A3B2E",
            Mica: "#F5DEB3",
            Quartz: "#E6E6FA",
            Salt: "#FFFFFF",
            "Silica Sand": "#F4A460",
            Strontium: "#FFB6C1",
            Talc: "#DCDCDC",
            Fireclay: "#B22222",
            "Oil Shale": "#4B3621",
        };
        // Configure cluster statistics for dominant commodity calculation
        const aggregateFields = Object.keys(commodityData).map((name) => ({
            name: `${name.replace(/\s+/g, "_").toLowerCase()}_count`,
            onStatisticField: "Commodity",
            statisticType: "sum",
            onStatisticExpression: `when($feature.Commodity == '${name}', 1, 0)`,
        }));

        aggregateFields.push({
            name: "dominant_commodity",
            onStatisticField: "Commodity",
            statisticType: "mode",
        });
        // Create GeoJSON layer with clustering enabled
        const geojsonLayer = new GeoJSONLayer({
            url: "data/Mine_Openings.geojson",
            title: "Abandoned Mine Openings in Nova Scotia",
            popupTemplate: template,
            renderer: mainRenderer,
            copyright:
                "Nova Scotia Abandoned Mine Openings Database | Cartography: Alex Hordal 2026 | Data 2024",
            outFields: ["*"],

            // Control the cluster reduction features.

            featureReduction: {
                type: "cluster",
                fields: aggregateFields,
                clusterRadius: 80,
                clusterMinSize: 16,
                clusterMaxSize: 60,
                maxScale: 8000,



                //Popup template

                popupTemplate: {
                    title: "Cluster Summary",
                    content: `<p>This cluster represents <b>{cluster_count}</b> mine openings.</p>
                    <hr> <p>Most common commodity: <b>{dominant_commodity}</b></p>`,
                },

                labelingInfo: [
                    {
                        labelExpressionInfo: {
                            expression: "Text($feature.cluster_count, '#,###')",
                        },
                        deconflictionStrategy: "none",
                        labelPlacement: "center-center",
                        symbol: {
                            type: "text",
                            color: "#efefef",
                            font: { family: "Roboto", size: 11, weight: "bold" },
                            haloColor: "black",
                            haloSize: 1,
                        },
                    },
                ],
            },
        });
        // Add layer to the map
        view.map.add(geojsonLayer);

         // Configure search to query mine attributes
        const search = document.querySelector("#mine_search");
        if (search) {
            search.sources = [
                {
                    layer: geojsonLayer,
                    searchFields: ["Name", "Commodity", "ShaftID"],
                    displayField: "Name",
                    exactMatch: false,
                    outFields: ["Name", "Location", "County", "Commodity", "ShaftID"],
                    name: "Nova Scotia Mine Openings",
                    placeholder: "Search Mine/ID or Commodity",
                    resultGraphicEnabled: true,
                    suggestionTemplate: "{Name} {ShaftID} ({Commodity}) - {Location}",
                    maxResults: 200,
                    maxSuggestions: 200,
                },
            ];
        }

        // Adjust popup docking behaviour (default undocked, but button is present)
        const popupComponent = document.querySelector("arcgis-popup");
        if (popupComponent) {
            popupComponent.dockEnabled = true;
            popupComponent.dockOptions = { buttonEnabled: true, breakpoint: true, featureMenuOpen: true, };
        }

        // Update cursor to indicate interactive features
        view.on("pointer-move", (event) => {
            view.hitTest(event).then((response) => {
                const hit = response.results.find(
                    (result) => result.graphic?.layer === geojsonLayer,
                );
                view.container.style.cursor = hit ? "pointer" : "default";
            });
        });
    }); // Closes ViewReadyChange listener
}); // Closes Require block

// Welcome Modal Logic
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("welcome-modal");
  const closeButton = document.getElementById("closeButton");

  if (modal && closeButton) {
    closeButton.onclick = function () {
      modal.style.display = "none";
    };
  }
});