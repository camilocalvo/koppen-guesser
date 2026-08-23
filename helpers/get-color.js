function getColor(climate) {
  switch (climate) {
    case "ET Polar-Tundra":
      return "#b2b2b2";
    case "EF Polar-Frost":
      return "#686868";
    case "Aw Tropical-Savanna":
      return "#47a9fb";
    case "BSh Arid-Steppe-Hot":
      return "#f5a300";
    case "BWh Arid-Desert-Hot":
      return "#fe0100";
    case "Af Tropical-Rainforest":
      return "#0000fe";
    case "Dsa Cold-Dry_Summer-Hot_Summer":
      return "#ff00fe";
    case "Am Tropical-Monsoon":
      return "#0277ff";
    case "Dwa Cold-Dry_Winter-Hot_Summer":
      return "#abb1ff";
    case "BSk Arid-Steppe-Cold":
      return "#ffdc63";
    case "Dwb Cold-Dry_Winter-Warm_Summer":
      return "#5a77db";
    case "Dfa Cold-Withouth_dry_season-Hot_Summer":
      return "#02ffff";
    case "Dfb Cold-Withouth_dry_season-Warm_Summer":
      return "#3ac7ff";
    case "Csb Temperate-Dry_Summer-Warm_Summer":
      return "#c6c701";
    case "Dfc Cold-Withouth_dry_season-Cold_Summer":
      return "#007e7d";
    case "Cfc Temperate-Withouth_dry_season-Cold_Summer":
      return "#35c702";
    case "BWk Arid-Desert-Cold":
      return "#fe9695";
    case "Cfa Temperate-Withouth_dry_season-Hot_Summer":
      return "#c6ff4f";
    case "Cfb Temperate-Withouth_dry_season-Warm_Summer":
      return "#66ff33";
    case "Csa Temperate-Dry_Summer-Hot_Summer":
      return "#ffff05";
    case "Dwc Cold-Dry_Winter-Cold_Summer":
      return "#4c51b5";
    case "Dsb Cold-Dry_Summer-Warm_Summer":
      return "#c700c8";
    case "Cwa Temperate-Dry_Winter-Hot_Summer":
      return "#96ff96";
    case "Dsc Cold-Dry_Summer-Cold_Summer":
      return "#963295";
    case "Cwb Temperate-Dry_Winter-Warm_Summer":
      return "#63c764";
    case "Cwc Temperate-Dry_Winter-Cold_Summer":
      return "#329633";
    case "Dfa Cold-Withouth_dry_season-Very_Cold_Winter":
      return "#123456";
    case "Dsd Cold-Dry_Summer-Very_Cold_Winter":
      return "#966495";
    case "Dwd Cold-Dry_Winter-Very_Cold_Winter":
      return "#320088";
    default:
      return "#000000";
  }
}
