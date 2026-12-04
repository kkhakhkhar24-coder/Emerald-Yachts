// App.jsx — routes updated April 2026
import EmeraldYachts from "../src/pages/EmeraldYachts/EmeraldYachts";
import DrakePassagePage from "../src/pages/DrakePassagePage/DrakePassagePage";
import ScenicVSSilversea from "../src/pages/ScenicVSSilversea/ScenicVSSilversea";
import AntarcticaCruise from "../src/pages/AntarcticaCruise/AntarcticaCruise";
import ScenicAntarctica from "../src/pages/ScenicAntarctica/ScenicAntarctica";
import ScenicvsEmeraldYachts from "../src/pages/ScenicvsEmeraldYachts/ScenicvsEmeraldYachts";
import EmeraldAzzurraVsEmeraldSakara from "../src/pages/EmeraldAzzurraVsEmeraldSakara/EmeraldAzzurraVsEmeraldSakara";
import { BrowserRouter } from "react-router-dom";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import LuxuryTravel from "./pages/LuxuryTravel/LuxuryTravel";
import ScenicVSFourSeasonsYachts from "./pages/ScenicVSFourSeasonsYachts/ScenicVSFourSeasonsYachts";
import EmeraldVsRitzCarltonPage from "./pages/EmeraldVSRitzCarltonYacht/Emeraldvsritzcarlton";
import LuxuryYachtCruises from "./pages/LuxuryYachtCruises/LuxuryYachtCruises";
import RiversideLuxuryCruises from "./pages/RiversideLuxuryCruises/RiversideLuxuryCruises";
import RiversideVikingRiverCruises from "./pages/RiversideVikingRiverCruises/RiversideVikingRiverCruises";
import RiversidevsAmaWaterways from "./pages/RiversidevsAmaWaterways/RiversidevsAmaWaterways";
import DistinctiveVoyageSailings from "./pages/DistinctiveVoyageSailings/DistinctiveVoyageSailings";
import OrientExpress from "./pages/OrientExpress/OrientExpress";
import TripToJapan from "./pages/TripToJapan/TripToJapan";
import FirstTimeJapan from "./pages/FirstTimeJapan/FirstTimeJapan";
import BestTimeJapan from "./pages/BestTimeVisitJapan/Besttimejapan";
import JapanTravelCost from "./pages/JapanTravelCost/JapanTravelCost";
import Japanlandvscruise from "./pages/Japanlandvscruise/Japanlandvscruise";
import LuxuryTravelToJapan from "./pages/LuxuryTravelJapan/LuxuryTravelToJapan";
import AzamaraCruisesGuide from "./pages/AzamaraCruisesGuide/AzamaraCruisesGuide";
import AzamaraVSVikingCruise from "./pages/AzamaraVSVikingCruise/AzamaraVSVikingCruise";
import AzamaraCabinsGuide from "./pages/AzamaraCabinsGuide/AzamaraCabinsGuide";
import AzamaraCabinsAlaskaGuide from "./pages/AzamaraCabinsAlaskaGuide/AzamaraCabinsAlaskaGuide";
import AzamaraAlaskaCruises from "./pages/AzamaraAlaskaCruises/AzamaraAlaskaCruises";
import WorldCruises from "./pages/WorldCruises2027-2029/WorldCruises";
import WorldCruiseCost from "./pages/WorldCruiseCost/WorldCruiseCost";
import RegentSevenSeasWorldCruiseGuide from "./pages/RegentSevenSeasWorldCruiseGuide/RegentSevenSeas";
import KenyaSafariMicato from "./pages/KenyaSafariwithMicatoSafaris/Kenyasafarimicato";
import KenyaVsTanzaniaSafari from "./pages/KenyaVsTanzaniaSafari/KenyaVsTanzaniaSafari";
import BestTimeGreatMigrationSafari from "./pages/BestTimeGreatMigrationSafari/BestTimeGreatMigrationSafari";
import LuxuryKenyaSafari from "./pages/LuxuryKenyaSafari/LuxuryKenyaSafari";
import LuxuryAfricanSafariCost from "./pages/LuxuryAfricanSafariCost/LuxuryAfricanSafariCost";
import BestAfricaSafari from "./pages/BestAfricanSafariForFirstTime/BestAfricaSafari";
import LuxurySafariAfrica from "./pages/Luxurysafariafrica/Luxurysafariafrica";
import BestAfricanSafariForFamilies from "./pages/BestAfricanSafariForFamilies/Bestafricasafariforfamilies";
import AzamaraShipComparison from "./pages/AzamaraShipComparison/Azamarashipcomparison";
import AzamaraMediterraneanCruises from "./pages/AzamaraMediterraneanCruises/AzamaraMediterraneanCruises";
import AzamaravsRegentSevenSeas from "./pages/AzamaravsRegentSevenSeas/AzamaravsRegentSevenSeas";
import AzamaraGreeceCruises from "./pages/AzamaraGreeceCruises/AzamaraGreeceCruises";
import AzamaraJapanCruises from "./pages/AzamaraJapanCruises/AzamaraJapanCruises";
import AzamaraWorthIt from "./pages/AzamaraWorthIt/AzamaraWorthIt";
import AzamaraCabinsGuide2026 from "./pages/AzamaraCabinsGuide2026/AzamaraCabinsGuide2026";
import BestCabinsOnAzamara from "./pages/BestCabinsOnAzamara/BestCabinsOnAzamara";
import FirstTimeLuxuryTravelers from "./pages/FirstTimeLuxuryTravelers/FirstTimeLuxuryTravelers";
import BestSuitesExploraJourneys from "./pages/BestSuitesExploraJourneys/BestSuitesExploraJourneys";
import BookExplora from "./pages/BookExplora/BookExplora";
import ExploraFAQ from "./pages/ExploraFAQ/ExploraFAQ";
import ExploraJourneysVsSilversea from "./pages/ExploraJourneysVsSilversea/ExploraJourneysVsSilversea";
import HXExpeditionsCruises from "./pages/HXExpeditionsCruises/HXExpeditionsCruises";
import Hxexpeditionsantarctica from "./pages/Hxexpeditionsantarctica/Hxexpeditionsantarctica";
import HXExpeditionsSvalbardCruises from "./pages/HXExpeditionsSvalbardCruises/HXExpeditionsSvalbardCruises";
import Hxexpeditionsgreenland from "./pages/Hxexpeditionsgreenland/Hxexpeditionsgreenland";
import HXExpeditionsGalápagosCruises from "./pages/HXExpeditionsGalápagosCruises/HXExpeditionsGalápagosCruises";
import Hxvsvikingexpeditions from "./pages/Hxvsvikingexpeditions/Hxvsvikingexpeditions";
import HXExpeditionsVsSilverseaExpeditions from "./pages/HXExpeditionsVsSilverseaExpeditions/HXExpeditionsVsSilverseaExpeditions";
import BestHXExpeditions from "./pages/Besthxexpeditions/Besthxexpeditions";
import Hxexpeditionsships from "./pages/Hxexpeditionsships/Hxexpeditionsships";
import DisneyCruiseAdultsWithoutKids from "./pages/DisneyCruiseAdultsWithoutKids/DisneyCruiseAdultsWithoutKids";
import Disneyluxurycruise from "./pages/Disneyluxurycruise/Disneyluxurycruise";
import DisneyCruiseWorthMoney from "./pages/DisneyCruiseWorthMoney/DisneyCruiseWorthMoney";
import DisneyvsRoyalCaribbean from "./pages/Disneyvsroyalcaribbean/Disneyvsroyalcaribbean";
import DisneyConciergeWorthIt from "./pages/DisneyConciergeWorthIt/DisneyConciergeWorthIt";
import Bestdisneycruiseshipforadults from "./pages/Bestdisneycruiseshipforadults/Bestdisneycruiseshipforadults";
import Disneyvscelebritycruises from "./pages/Disneyvscelebritycruises/Disneyvscelebritycruises";
import DisneyWishVsDisneyTreasure from "./pages/DisneyWishVsDisneyTreasure/DisneyWishVsDisneyTreasure";
import CastawayCayVsLookoutCay from "./pages/CastawayCayVsLookoutCay/CastawayCayVsLookoutCay";
import DisneyConciergeBenefitsExplained from "./pages/DisneyConciergeBenefitsExplained/DisneyConciergeBenefitsExplained";
import DisneyCruiseDiningGuide from "./pages/Disneycruisediningguide/Disneycruisediningguide";
import BestDisneyCruiseCabins from "./pages/BestDisneyCruiseCabins/BestDisneyCruiseCabins";
import Disneycruisebookingtimeline from "./pages/Disneycruisebookingtimeline/Disneycruisebookingtimeline";
import Disneycruisepackinglist from "./pages/Disneycruisepackinglist/Disneycruisepackinglist";
import VikingRhineRiverCruises from "./pages/VikingRhineRiverCruises/VikingRhineRiverCruises";
import VikingChristmasMarketCruises from "./pages/VikingChristmasMarketCruises/VikingChristmasMarketCruises";
import Vikingmediterraneancruises from "./pages/Vikingmediterraneancruises/Vikingmediterraneancruises";
import Vikingalaskacruises from "./pages/Vikingalaskacruises/Vikingalaskacruises";
import VikingIcelandCruises from "./pages/VikingIcelandCruises/VikingIcelandCruises";
import VikingVsAmaWaterways from "./pages/VikingVsAmaWaterways/VikingVsAmaWaterways";
import VikingVsTauck from "./pages/VikingVsTauck/VikingVsTauck";
import Vikingvsscenic from "./pages/Vikingvsscenic/Vikingvsscenic";
import Vikingvsuniworld from "./pages/Vikingvsuniworld/Vikingvsuniworld";
import Whyiresistedviking from "./pages/Whyiresistedviking/Whyiresistedviking";
import VikingCruiseResourceCenter from "./pages/VikingCruiseResourceCenter/VikingCruiseResourceCenter";
import DonorRiverCruises from "./pages/Donorrivercruises/Donorrivercruises";
import Donorsafaris from "./pages/Donorsafaris/Donorsafaris";
import TravelProgramsOperaCompanies from "./pages/TravelProgramsOperaCompanies/TravelProgramsOperaCompanies";
import TravelProgramsSymphonyOrchestras from "./pages/TravelProgramsSymphonyOrchestras/TravelProgramsSymphonyOrchestras";
import Performingartstravel from "./pages/Performingartstravel/Performingartstravel";
import Whytraveldonorengagement from "./pages/Whytraveldonorengagement/Whytraveldonorengagement";
import Exploravsregent from "./pages/Exploravsregent/Exploravsregent";
import Exploravsritzcarlton from "./pages/Exploravsritzcarlton/Exploravsritzcarlton";
import Exploravsviking from "./pages/Exploravsviking/Exploravsviking";
import Exploravsoceania from "./pages/Exploravsoceania/Exploravsoceania";
import Exploravsscenic from "./pages/Exploravsscenic/Exploravsscenic";
import Exploravsponant from "./pages/Exploravsponant/Exploravsponant";
import Exploravscrystal from "./pages/Exploravscrystal/Exploravscrystal";
import PrivateEquityFamilyTravel from "./pages/PrivateEquityFamilyTravel/PrivateEquityFamilyTravel";
import RitzCarltonVsSeabourn from "./pages/RitzCartlon/RitzCarltonVsSeabourn/RitzCarltonVsSeabourn";
import FamilyLegacyTravel from "./pages/FamilyLegacyTravel/FamilyLegacyTravel";
import MultigenerationalLuxuryTravel from "./pages/MultigenerationalLuxuryTravel/MultigenerationalLuxuryTravel";
import Familyofficetravelplanning from "./pages/Familyofficetravelplanning/Familyofficetravelplanning";
import Executivefamilyretreats from "./pages/Executivefamilyretreats/Executivefamilyretreats";
import Familygovernanceretreats from "./pages/Familygovernanceretreats/Familygovernanceretreats";
import Luxuryfamilycelebrations from "./pages/Luxuryfamilycelebrations/Luxuryfamilycelebrations";
import Privatejetconciergetravel from "./pages/Privatejetconciergetravel/Privatejetconciergetravel";
import Privatevillasexclusiveresorts from "./pages/Privatevillasexclusiveresorts/Privatevillasexclusiveresorts";
import Safarisexpeditionsbucketlisttravel from "./pages/Safarisexpeditionsbucketlisttravel/Safarisexpeditionsbucketlisttravel";
import Luxurywellnessretreats from "./pages/Luxurywellnessretreats/Luxurywellnessretreats";
import Philanthropicpurposedriventravel from "./pages/Philanthropicpurposedriventravel/Philanthropicpurposedriventravel";
import Luxurycruisesforaffluentfamilies from "./pages/Luxurycruisesforaffluentfamilies/Luxurycruisesforaffluentfamilies";
import Internationalfamilyadventures from "./pages/Internationalfamilyadventures/Internationalfamilyadventures";
import Businessmilestoneliquidityeventtravel from "./pages/Businessmilestoneliquidityeventtravel/Businessmilestoneliquidityeventtravel";
import Privacysecuritytravelplanning from "./pages/Privacysecuritytravelplanning/Privacysecuritytravelplanning";
import Buildingstrongerfamiliesthroughtravel from "./pages/Buildingstrongerfamiliesthroughtravel/Buildingstrongerfamiliesthroughtravel";
import Scenicluxuryyachtguide from "./pages/ScenicCruise/Scenicluxuryyachtguide/Scenicluxuryyachtguide";
import Sceniceclipsereviews from "./pages/ScenicCruise/Sceniceclipsereviews/Sceniceclipsereviews";
import Sceniceclipseiireviews from "./pages/ScenicCruise/Sceniceclipseiireviews/Sceniceclipseiireviews";
import ScenicvsPonant from "./pages/ScenicCruise/ScenicvsPonant/ScenicvsPonant";
import ScenicVsSeabourn from "./pages/ScenicCruise/ScenicvsSeabourn/ScenicVsSeabourn";
import IsScenicWorthIt from "./pages/ScenicCruise/IsScenicworthit/IsScenicWorthIt";
import Whatisincludedonscenic from "./pages/ScenicCruise/Whatisincludedonscenic/Whatisincludedonscenic";
import ScenicGreenlandCruises from "./pages/ScenicCruise/ScenicGreenlandCruises/ScenicGreenlandCruises";
import Scenicmediterraneancruises from "./pages/ScenicCruise/Scenicmediterraneancruises/Scenicmediterraneancruises";
import Scenicicelandcruises from "./pages/ScenicCruise/Scenicicelandcruises/Scenicicelandcruises";
import Scenicfoodreview from "./pages/ScenicCruise/Scenicfoodreview/Scenicfoodreview";
import Sceniccabinsguide from "./pages/ScenicCruise/Sceniccabinsguide/Sceniccabinsguide";
import Bestscenicsuites from "./pages/ScenicCruise/Bestscenicsuites/Bestscenicsuites";
import ScenicHelicopterExperience from "./pages/ScenicCruise/ScenicHelicopterExperience/ScenicHelicopterExperience";
import ScenicSubmarineExperience from "./pages/ScenicCruise/ScenicSubmarineExperience/ScenicSubmarineExperience";
import BestExpeditionCruises from "./pages/ScenicCruise/BestExpeditionCruises/BestExpeditionCruises";
import BestLuxuryExpeditionCruises from "./pages/ScenicCruise/BestLuxuryExpeditionCruises/BestLuxuryExpeditionCruises";
import UniworldRiverCruises from "./pages/UniworldCruise/UniworldRiverCruises/UniworldRiverCruises";
import UniworldRiverCruisesReview from "./pages/UniworldCruise/UniworldRiverCruisesReview/UniworldRiverCruisesReview";
import Uniworldcruiseandrailjourneys from "./pages/UniworldCruise/Uniworldcruiseandrailjourneys/Uniworldcruiseandrailjourneys";
import Uniworldrhinerivercruises from "./pages/UniworldCruise/Uniworldrhinerivercruises/Uniworldrhinerivercruises";
import WhatIsIncludedOnUniworld from "./pages/UniworldCruise/Whatisincludedonuniworld/Whatisincludedonuniworld";
import UniworldRiverCruiseCost from "./pages/UniworldCruise/Uniworldrivercruisecost/Uniworldrivercruisecost";
import IsUniworldWorthIt from "./pages/UniworldCruise/IsUniworldWorthIt/IsUniworldWorthIt";
import UniworldShipsSuites from "./pages/UniworldCruise/UniworldShipsSuites/UniworldShipsSuites";
import Uniworlddanuberivercruises from "./pages/UniworldCruise/Uniworlddanuberivercruises/Uniworlddanuberivercruises";
import Uniworldseinerivercruises from "./pages/UniworldCruise/Uniworldseinerivercruises/Uniworldseinerivercruises";
import Uniworldrhonesaonerivercruises from "./pages/UniworldCruise/Uniworldrhonesaonerivercruises/Uniworldrhonesaonerivercruises";
import Uniworldbordeauxrivercruises from "./pages/UniworldCruise/Uniworldbordeauxrivercruises/Uniworldbordeauxrivercruises";
import UniworldCabinCategories from "./pages/UniworldCruise/UniworldCabinCategories/UniworldCabinCategories";
import UniworldBestCabins from "./pages/UniworldCruise/UniworldBestCabins/UniworldBestCabins";
import UniworldBestItineraries from "./pages/UniworldCruise/UniworldBestItineraries/UniworldBestItineraries";
import FirstTimeUniworldRiverCruiseGuide from "./pages/UniworldCruise/FirstTimeUniworldRiverCruiseGuide/FirstTimeUniworldRiverCruiseGuide";
import UniworldVeniceItalyRiverCruises from "./pages/UniworldCruise/UniworldVeniceItalyRiverCruises/UniworldVeniceItalyRiverCruises";
import UniworldEgyptNileRiverCruises from "./pages/UniworldCruise/UniworldEgyptNileRiverCruises/UniworldEgyptNileRiverCruises";
import Uniworldvsavalonwaterways from "./pages/UniworldCruise/Uniworldvsavalonwaterways/Uniworldvsavalonwaterways";
import Uniworldvstauckrivercruises from "./pages/UniworldCruise/Uniworldvstauckrivercruises/Uniworldvstauckrivercruises";
import Uniworldvsriversideluxurycruises from "./pages/UniworldCruise/Uniworldvsriversideluxurycruises/Uniworldvsriversideluxurycruises";
import UniworldFoodDining from "./pages/UniworldCruise/UniworldFoodDining/UniworldFoodDining";
import UniworldDressCodePacking from "./pages/UniworldCruise/UniworldDressCodePacking/UniworldDressCodePacking";
import UniworldAirfareTransfers from "./pages/UniworldCruise/UniworldAirfareTransfers/UniworldAirfareTransfers";
import UniworldSoloTravel from "./pages/UniworldCruise/UniworldSoloTravel/UniworldSoloTravel";
import UniworldFamilyCruises from "./pages/UniworldCruise/UniworldFamilyCruises/UniworldFamilyCruises";
import UniworldChristmasMarketCruises from "./pages/UniworldCruise/UniworldChristmasMarketCruises/UniworldChristmasMarketCruises";
import UniworldvsScenicRiverCruises from "./pages/UniworldCruise/UniworldvsScenicRiverCruises/UniworldvsScenicRiverCruises";
import UniworldvsAmaWaterways from "./pages/UniworldCruise/UniworldvsAmaWaterways/UniworldvsAmaWaterways";
import CelebrityCruises from "./pages/CelebrityCruise/CelebrityCruises/CelebrityCruises";
import WhatsIncludedCelebrityCruise from "./pages/CelebrityCruise/WhatsIncludedCelebrityCruise/WhatsIncludedCelebrityCruise";
import CelebrityCruiseShipsCompleteFleetGuide from "./pages/CelebrityCruise/CelebrityCruiseShipsCompleteFleetGuide/CelebrityCruiseShipsCompleteFleetGuide";
import CelebrityStateroomsSuitesGuide from "./pages/CelebrityCruise/CelebrityStateroomsSuitesGuide/CelebrityStateroomsSuitesGuide";
import CelebrityCruisesTheRetreat from "./pages/CelebrityCruise/CelebrityCruisesTheRetreat/CelebrityCruisesTheRetreat";
import CelebrityAllIncluded from "./pages/CelebrityCruise/CelebrityAllIncluded/CelebrityAllIncluded";
import CelebrityDrinkPackages from "./pages/CelebrityCruise/CelebrityDrinkPackages/CelebrityDrinkPackages";
import CelebrityCruisesDining from "./pages/CelebrityCruise/CelebrityCruisesDining/CelebrityCruisesDining";
import CelebrityEdgeSeriesShipsGuide from "./pages/CelebrityCruise/CelebrityEdgeSeriesShipsGuide/CelebrityEdgeSeriesShipsGuide";
import CelebrityCruisesFAQs from "./pages/CelebrityCruise/CelebrityCruisesFAQs/CelebrityCruisesFAQs";
import WhyBookCelebrityWithTripsAndShips from "./pages/CelebrityCruise/WhyBookCelebrityWithTripsAndShips/WhyBookCelebrityWithTripsAndShips";
import CelebrityCruisesVsRoyalCaribbean from "./pages/CelebrityCruise/CelebrityCruisesVsRoyalCaribbean/CelebrityCruisesVsRoyalCaribbean";
import CelebrityCruisesVsPrincess from "./pages/CelebrityCruise/CelebrityCruisesVsPrincess/CelebrityCruisesVsPrincess";
import Celebrityxcelcruiseshipguide from "./pages/CelebrityCruise/Celebrityxcelcruiseshipguide/Celebrityxcelcruiseshipguide";
import Celebrityascentcruiseshipguide from "./pages/CelebrityCruise/Celebrityascentcruiseshipguide/Celebrityascentcruiseshipguide";
import Celebritybeyondcruiseshipguide from "./pages/CelebrityCruise/Celebritybeyondcruiseshipguide/Celebritybeyondcruiseshipguide";
import Celebrityapexcruiseshipguide from "./pages/CelebrityCruise/Celebrityapexcruiseshipguide/Celebrityapexcruiseshipguide";
import Celebrityedgecruiseshipguide from "./pages/CelebrityCruise/Celebrityedgecruiseshipguide/Celebrityedgecruiseshipguide";
import Celebrityedgevssolsticeseries from "./pages/CelebrityCruise/Celebrityedgevssolsticeseries/Celebrityedgevssolsticeseries";
import Celebrityrivercruises from "./pages/CelebrityCruise/Celebrityrivercruises/Celebrityrivercruises";
import Celebrityrhinerivercruises from "./pages/CelebrityCruise/Celebrityrhinerivercruises/Celebrityrhinerivercruises";
import Celebritydanuberivercruises from "./pages/CelebrityCruise/Celebritydanuberivercruises/Celebritydanuberivercruises";
import Celebritygalapagoscruises from "./pages/CelebrityCruise/Celebritygalapagoscruises/Celebritygalapagoscruises";
import Celebrityalaskacruises from "./pages/CelebrityCruise/Celebrityalaskacruises/Celebrityalaskacruises";
import Celebritymediterraneancruises from "./pages/CelebrityCruise/Celebritymediterraneancruises/Celebritymediterraneancruises";
import Celebritycaribbeancruises from "./pages/CelebrityCruise/Celebritycaribbeancruises/Celebritycaribbeancruises";
import Celebrityaquaclassvsconciergeclass from "./pages/CelebrityCruise/Celebrityaquaclassvsconciergeclass/Celebrityaquaclassvsconciergeclass";
import Celebrityinfiniteveranda from "./pages/CelebrityCruise/Celebrityinfiniteveranda/Celebrityinfiniteveranda";
import Celebrityoffersloyalty from "./pages/CelebrityCruise/Celebrityoffersloyalty/Celebrityoffersloyalty";
import RequestCelebrityCruiseQuote from "./pages/CelebrityCruise/Requestcelebritycruisequote/Requestcelebritycruisequote";
import AmaWaterwaysUltimateGuide from "./pages/AmaWaterwaysUltimateGuide/AmaWaterwaysUltimateGuide";
import RitzCarltonYachtCollection from "./pages/RitzCartlon/RitzCarltonYachtCollection/RitzCarltonYachtCollection";
import RitzCarltonYachtCollectionCost from "./pages/RitzCartlon/RitzCarltonYachtCollectionCost/RitzCarltonYachtCollectionCost";
import RitzCarltonYachtCollectionIncluded from "./pages/RitzCartlon/RitzCarltonYachtCollectionIncluded/RitzCarltonYachtCollectionIncluded";
import RitzCarltonYachtCollectionReviews from "./pages/RitzCartlon/RitzCarltonYachtCollectionReviews/RitzCarltonYachtCollectionReviews";
import RitzCarltonEvrimaVsIlmaVsLuminara from "./pages/RitzCartlon/RitzCarltonEvrimaVsIlmaVsLuminara/RitzCarltonEvrimaVsIlmaVsLuminara";
import RitzCarltonVsExploraJourneys from "./pages/RitzCartlon/RitzCarltonVsExploraJourneys/RitzCarltonVsExploraJourneys";
import RitzCarltonYachtCollectionDressCode from "./pages/RitzCartlon/RitzCarltonYachtCollectionDressCode/RitzCarltonYachtCollectionDressCode";
import RitzCarltonYachtCollectionFamiliesChildren from "./pages/RitzCartlon/RitzCarltonYachtCollectionFamiliesChildren/RitzCarltonYachtCollectionFamiliesChildren";
import RitzCarltonMarriottBonvoyPoints from "./pages/RitzCartlon/RitzCarltonMarriottBonvoyPoints/RitzCarltonMarriottBonvoyPoints";
import RitzCarltonYachtCollectionSuites from "./pages/RitzCartlon/RitzCarltonYachtCollectionSuites/RitzCarltonYachtCollectionSuites";
import RitzCarltonYachtShoreExcursionsIncluded from "./pages/RitzCartlon/RitzCarltonYachtShoreExcursionsIncluded/RitzCarltonYachtShoreExcursionsIncluded";
import RitzCarltonYachtForNonCruisers from "./pages/RitzCartlon/RitzCarltonYachtForNonCruisers/RitzCarltonYachtForNonCruisers";
import RitzCarltonYachtCruisesFromMiami from "./pages/RitzCartlon/RitzCarltonYachtCruisesFromMiami/RitzCarltonYachtCruisesFromMiami";
import RitzCarltonYachtCaribbeanCruises from "./pages/RitzCartlon/RitzCarltonYachtCaribbeanCruises/RitzCarltonYachtCaribbeanCruises";
import RitzCarltonYachtTravelAdvisor from "./pages/RitzCartlon/RitzCarltonYachtTravelAdvisor/RitzCarltonYachtTravelAdvisor";
import RitzCarltonYachtTravelAdvisorFlorida from "./pages/RitzCartlon/RitzCarltonYachtTravelAdvisorFlorida/RitzCarltonYachtTravelAdvisorFlorida";
import RitzCarltonYachtTravelAdvisorOrlando from "./pages/RitzCartlon/RitzCarltonYachtTravelAdvisorOrlando/RitzCarltonYachtTravelAdvisorOrlando";
import HowToChooseRightRitzCarltonYachtSuiteItinerary from "./pages/RitzCartlon/HowToChooseRightRitzCarltonYachtSuiteItinerary/HowToChooseRightRitzCarltonYachtSuiteItinerary";
import WomenOnlyTours from "./pages/LuxurySoloWomensTravel/WomenOnlyTours/WomenOnlyTours";
import WomenOver50 from "./pages/LuxurySoloWomensTravel/WomenOver50/WomenOver50";
import BestDestinations from "./pages/LuxurySoloWomensTravel/BestDestinations/BestDestinations";
import SoloRiverCruises from "./pages/LuxurySoloWomensTravel/SoloRiverCruises/SoloRiverCruises";
import TravelSafety from "./pages/LuxurySoloWomensTravel/TravelSafety/TravelSafety";
import SingleSupplementCruises from "./pages/LuxurySoloWomensTravel/SingleSupplementCruises/SingleSupplementCruises";
import SoloVsGroupTravel from "./pages/LuxurySoloWomensTravel/SoloVsGroupTravel/SoloVsGroupTravel";
import SoloAfricanSafaris from "./pages/LuxurySoloWomensTravel/SoloAfricanSafaris/SoloAfricanSafaris";

// ─── Crystal Cruises Pages ────────────────────────────────────────────────────
import CrystalCruises from "./pages/CrystalCruises/CrystalCruisesGuide/CrystalCruisesGuide";
import CrystalCruisesCost from "./pages/CrystalCruises/CrystalCruisesCost/CrystalCruisesCost";
import CrystalCruisesWhatsIncluded from "./pages/CrystalCruises/CrystalCruisesWhatsIncluded/CrystalCruisesWhatsIncluded";
import CrystalCruisesWorthIt from "./pages/CrystalCruises/CrystalCruisesWorthIt/CrystalCruisesWorthIt";
import CrystalSerenityVsSymphony from "./pages/CrystalCruises/CrystalSerenityVsSymphony/CrystalSerenityVsSymphony";
import CrystalVsRegent from "./pages/CrystalCruises/CrystalVsRegent/CrystalVsRegent";
import CrystalDressCode from "./pages/CrystalCruises/CrystalDressCode/CrystalDressCode";
import CrystalSuites from "./pages/CrystalCruises/CrystalSuites/CrystalSuites";
import CrystalDining from "./pages/CrystalCruises/CrystalDining/CrystalDining";
import CrystalVsSilversea from "./pages/CrystalCruises/CrystalVsSilversea/CrystalVsSilversea";
import CrystalSerenityGuide from "./pages/CrystalCruises/CrystalSerenityGuide/CrystalSerenityGuide";
import CrystalSymphonyGuide from "./pages/CrystalCruises/CrystalSymphonyGuide/CrystalSymphonyGuide";
import CrystalCruisesItineraries from "./pages/CrystalCruises/CrystalCruisesItineraries/CrystalCruisesItineraries";

// ─── Princess Cruises Pages ───────────────────────────────────────────────────
import PrincessCruisesGuide from "./pages/PrincessCruises/PrincessCruisesGuide/PrincessCruisesGuide";
import PrincessCruisesCost from "./pages/PrincessCruises/PrincessCruisesCost/PrincessCruisesCost";
import PrincessCruisesWhatsIncluded from "./pages/PrincessCruises/PrincessCruisesWhatsIncluded/PrincessCruisesWhatsIncluded";
import PrincessCruisesPlusVsPremier from "./pages/PrincessCruises/PrincessCruisesPlusVsPremier/PrincessCruisesPlusVsPremier";
import PrincessCruisesPlus from "./pages/PrincessCruises/PrincessCruisesPlus/PrincessCruisesPlus";
import PrincessCruisesPremier from "./pages/PrincessCruises/PrincessCruisesPremier/PrincessCruisesPremier";
import PrincessCruisesShips from "./pages/PrincessCruises/PrincessCruisesShips/PrincessCruisesShips";
import PrincessCruisesShipClasses from "./pages/PrincessCruises/PrincessCruisesShipClasses/PrincessCruisesShipClasses";
import PrincessCruisesStateroomsSuites from "./pages/PrincessCruises/PrincessCruisesStateroomsSuites/PrincessCruisesStateroomsSuites";
import PrincessCruisesBalconyVsMiniSuite from "./pages/PrincessCruises/PrincessCruisesBalconyVsMiniSuite/PrincessCruisesBalconyVsMiniSuite";
import PrincessCruisesReserveVsSanctuary from "./pages/PrincessCruises/PrincessCruisesReserveVsSanctuary/PrincessCruisesReserveVsSanctuary";
import PrincessCruisesAlaska from "./pages/PrincessCruises/PrincessCruisesAlaska/PrincessCruisesAlaska";
import PrincessCruisesAlaskaCruisetours from "./pages/PrincessCruises/PrincessCruisesAlaskaCruisetours/PrincessCruisesAlaskaCruisetours";
import PrincessCruisesVoyageOfGlaciersVsInsidePassage from "./pages/PrincessCruises/PrincessCruisesVoyageOfGlaciersVsInsidePassage/PrincessCruisesVoyageOfGlaciersVsInsidePassage";
import PrincessCruisesAlaskaDeparturePorts from "./pages/PrincessCruises/PrincessCruisesAlaskaDeparturePorts/PrincessCruisesAlaskaDeparturePorts";
import PrincessCruisesDining from "./pages/PrincessCruises/PrincessCruisesDining/PrincessCruisesDining";
import PrincessCruisesDrinkPackages from "./pages/PrincessCruises/PrincessCruisesDrinkPackages/PrincessCruisesDrinkPackages";
import PrincessCruisesWiFi from "./pages/PrincessCruises/PrincessCruisesWiFi/PrincessCruisesWiFi";
import PrincessCruisesMedallionApp from "./pages/PrincessCruises/PrincessCruisesMedallionApp/PrincessCruisesMedallionApp";
import PrincessCruisesGratuities from "./pages/PrincessCruises/PrincessCruisesGratuities/PrincessCruisesGratuities";
import PrincessCruisesDressCode from "./pages/PrincessCruises/PrincessCruisesDressCode/PrincessCruisesDressCode";
import PrincessCruisesVsCelebrity from "./pages/PrincessCruises/PrincessCruisesVsCelebrity/PrincessCruisesVsCelebrity";
import PrincessCruisesVsHollandAmerica from "./pages/PrincessCruises/PrincessCruisesVsHollandAmerica/PrincessCruisesVsHollandAmerica";
import PrincessCruisesVsRoyalCaribbean from "./pages/PrincessCruises/PrincessCruisesVsRoyalCaribbean/PrincessCruisesVsRoyalCaribbean";
import PrincessCruisesFamilies from "./pages/PrincessCruises/PrincessCruisesFamilies/PrincessCruisesFamilies";
import PrincessCruisesAccessibility from "./pages/PrincessCruises/PrincessCruisesAccessibility/PrincessCruisesAccessibility";
import PrincessCruisesSoloTravelers from "./pages/PrincessCruises/PrincessCruisesSoloTravelers/PrincessCruisesSoloTravelers";
import PrincessCruisesMediterranean from "./pages/PrincessCruises/PrincessCruisesMediterranean/PrincessCruisesMediterranean";
import PrincessCruisesCaribbean from "./pages/PrincessCruises/PrincessCruisesCaribbean/PrincessCruisesCaribbean";
import PrincessCruisesWorldCruises from "./pages/PrincessCruises/PrincessCruisesWorldCruises/PrincessCruisesWorldCruises";
import PrincessCruisesCaptainsCircle from "./pages/PrincessCruises/PrincessCruisesCaptainsCircle/PrincessCruisesCaptainsCircle";
function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<OrientExpress />}></Route>
          <Route path="/emerald-yachts" element={<EmeraldYachts />}></Route>
          <Route
            path="/DrakePassagePage"
            element={<DrakePassagePage />}
          ></Route>
          <Route
            path="/scenic-vs-silversea-antarctica"
            element={<ScenicVSSilversea />}
          ></Route>
          <Route
            path="/antarctica-cruise-cost"
            element={<AntarcticaCruise />}
          ></Route>
          <Route
            path="/scenic-antarctica-cruise"
            element={<ScenicAntarctica />}
          ></Route>
          <Route path="/luxury-travel" element={<LuxuryTravel />}></Route>
          <Route
            path="/scenic-vs-emerald-yachts"
            element={<ScenicvsEmeraldYachts />}
          ></Route>
          <Route
            path="/scenic-vs-four-seasons-yachts"
            element={<ScenicVSFourSeasonsYachts />}
          ></Route>
          <Route
            path="/emerald-azzurra-vs-emerald-sakara"
            element={<EmeraldAzzurraVsEmeraldSakara />}
          ></Route>
          <Route
            path="/emerald-yachts-vs-ritz-carlton-yacht-collection"
            element={<EmeraldVsRitzCarltonPage />}
          ></Route>
          <Route
            path="/luxury-yacht-cruises"
            element={<LuxuryYachtCruises />}
          ></Route>
          <Route
            path="/riverside-luxury-cruises"
            element={<RiversideLuxuryCruises />}
          ></Route>
          <Route
            path="/riverside-vs-viking-river-cruises"
            element={<RiversideVikingRiverCruises />}
          ></Route>
          <Route
            path="/riverside-vs-amawaterways"
            element={<RiversidevsAmaWaterways />}
          ></Route>
          <Route
            path="/distinctive-voyage-sailings"
            element={<DistinctiveVoyageSailings />}
          ></Route>
          <Route path="/trip-to-japan" element={<TripToJapan />}></Route>
          <Route
            path="/luxury-travel-to-japan"
            element={<LuxuryTravelToJapan />}
          ></Route>
          <Route
            path="/first-time-japan-itinerary"
            element={<FirstTimeJapan />}
          ></Route>
          <Route
            path="/japan-travel-cost"
            element={<JapanTravelCost />}
          ></Route>
          <Route
            path="/best-time-to-visit-japan"
            element={<BestTimeJapan />}
          ></Route>
          <Route
            path="/japan-land-vs-cruise"
            element={<Japanlandvscruise />}
          ></Route>
          <Route
            path="/azamara-cruises-guide-2026-2027"
            element={<AzamaraCruisesGuide />}
          ></Route>
          <Route
            path="/azamara-vs-viking-ocean-cruises"
            element={<AzamaraVSVikingCruise />}
          ></Route>
          <Route
            path="/azamara-cabins-guide"
            element={<AzamaraCabinsGuide />}
          ></Route>
          <Route
            path="/azamara-alaska-cruises"
            element={<AzamaraAlaskaCruises />}
          ></Route>
          <Route
            path="/azamara-cabins-alaska-guide"
            element={<AzamaraCabinsAlaskaGuide />}
          ></Route>
          <Route path="/world-cruises" element={<WorldCruises />}></Route>
          <Route
            path="/world-cruise-cost"
            element={<WorldCruiseCost />}
          ></Route>
          <Route
            path="/regent-seven-seas-world-cruise-guide"
            element={<RegentSevenSeasWorldCruiseGuide />}
          ></Route>
          <Route
            path="/luxury-kenya-safari-micato"
            element={<KenyaSafariMicato />}
          ></Route>
          <Route
            path="/kenya-vs-tanzania-safari"
            element={<KenyaVsTanzaniaSafari />}
          ></Route>
          <Route
            path="/best-time-great-migration-safari"
            element={<BestTimeGreatMigrationSafari />}
          ></Route>

          <Route
            path="/luxury-kenya-safari"
            element={<LuxuryKenyaSafari />}
          ></Route>
          <Route
            path="/luxury-african-safari-cost"
            element={<LuxuryAfricanSafariCost />}
          ></Route>
          <Route
            path="/best-african-safari-for-first-timers"
            element={<BestAfricaSafari />}
          ></Route>

          <Route
            path="/best-country-for-luxury-safari-in-africa/"
            element={<LuxurySafariAfrica />}
          />

          <Route
            path="/best-african-safari-for-families/"
            element={<BestAfricanSafariForFamilies />}
          />

          <Route
            path="/azamara-ship-comparison"
            element={<AzamaraShipComparison />}
          />

          <Route
            path="/azamara-mediterranean-cruises"
            element={<AzamaraMediterraneanCruises />}
          />

          <Route
            path="/azamara-vs-regent-seven-seas"
            element={<AzamaravsRegentSevenSeas />}
          />

          <Route
            path="/azamara-greece-cruises"
            element={<AzamaraGreeceCruises />}
          />

          <Route
            path="/azamara-japan-cruises"
            element={<AzamaraJapanCruises />}
          />

          <Route path="/azamara-worth-it" element={<AzamaraWorthIt />} />

          <Route
            path="/azamara-cabins-guide-2026"
            element={<AzamaraCabinsGuide2026 />}
          />

          <Route
            path="/best-cabins-on-azamara"
            element={<BestCabinsOnAzamara />}
          />

          <Route
            path="/best-explora-cruises-for-first-time-luxury-travelers"
            element={<FirstTimeLuxuryTravelers />}
          />

          <Route
            path="/best-suites-on-explora-journeys"
            element={<BestSuitesExploraJourneys />}
          />

          <Route
            path="/should-you-book-explora-through-a-travel-advisor"
            element={<BookExplora />}
          />

          <Route path="/explora-faq-before-booking" element={<ExploraFAQ />} />

          <Route
            path="/explora-journeys-vs-silversea"
            element={<ExploraJourneysVsSilversea />}
          />

          <Route path="/hx-expeditions" element={<HXExpeditionsCruises />} />

          <Route
            path="/hx-expeditions-antarctica-cruises"
            element={<Hxexpeditionsantarctica />}
          />

          <Route
            path="/hx-expeditions-svalbard-cruises"
            element={<HXExpeditionsSvalbardCruises />}
          />

          <Route
            path="/hx-expeditions-greenland-cruises"
            element={<Hxexpeditionsgreenland />}
          />

          <Route
            path="/hx-expeditions-galapagos-cruises"
            element={<HXExpeditionsGalápagosCruises />}
          />

          <Route
            path="/hx-expeditions-vs-viking-expeditions"
            element={<Hxvsvikingexpeditions />}
          />

          <Route
            path="/hx-expeditions-vs-silversea-expeditions"
            element={<HXExpeditionsVsSilverseaExpeditions />}
          />

          <Route
            path="/best-hx-expeditions-cruises-for-first-timers"
            element={<BestHXExpeditions />}
          />

          <Route
            path="/hx-expeditions-ships"
            element={<Hxexpeditionsships />}
          />

          <Route
            path="/disney-cruise-for-adults-without-kids"
            element={<DisneyCruiseAdultsWithoutKids />}
          />

          <Route
            path="/what-luxury-travelers-get-wrong-about-disney-cruise-line"
            element={<Disneyluxurycruise />}
          />

          <Route
            path="/is-disney-cruise-line-worth-the-money"
            element={<DisneyCruiseWorthMoney />}
          />

          <Route
            path="/disney-cruise-vs-royal-caribbean"
            element={<DisneyvsRoyalCaribbean />}
          />

          <Route
            path="/is-disney-concierge-worth-it"
            element={<DisneyConciergeWorthIt />}
          />

          <Route
            path="/best-disney-cruise-ship-for-adults"
            element={<Bestdisneycruiseshipforadults />}
          />

          <Route
            path="/disney-cruise-vs-celebrity-cruises"
            element={<Disneyvscelebritycruises />}
          />

          <Route
            path="/disney-wish-vs-disney-treasure"
            element={<DisneyWishVsDisneyTreasure />}
          />

          <Route
            path="/castaway-cay-vs-lookout-cay"
            element={<CastawayCayVsLookoutCay />}
          />

          <Route
            path="/disney-concierge-benefits-explained"
            element={<DisneyConciergeBenefitsExplained />}
          />

          <Route
            path="/disney-cruise-dining-guide"
            element={<DisneyCruiseDiningGuide />}
          />

          <Route
            path="/best-disney-cruise-cabins"
            element={<BestDisneyCruiseCabins />}
          />

          <Route
            path="/disney-cruise-booking-timeline"
            element={<Disneycruisebookingtimeline />}
          />

          <Route
            path="/disney-cruise-packing-list"
            element={<Disneycruisepackinglist />}
          />

          <Route
            path="/viking-rhine-river-cruises"
            element={<VikingRhineRiverCruises />}
          />

          <Route
            path="/viking-christmas-market-cruises"
            element={<VikingChristmasMarketCruises />}
          />

          <Route
            path="/viking-mediterranean-cruises"
            element={<Vikingmediterraneancruises />}
          />

          <Route
            path="/viking-alaska-cruises"
            element={<Vikingalaskacruises />}
          />

          <Route
            path="/viking-iceland-cruises"
            element={<VikingIcelandCruises />}
          />

          <Route
            path="/viking-vs-amawaterways"
            element={<VikingVsAmaWaterways />}
          />

          <Route path="/viking-vs-tauck" element={<VikingVsTauck />} />

          <Route path="/viking-vs-scenic" element={<Vikingvsscenic />} />

          <Route path="/viking-vs-uniworld" element={<Vikingvsuniworld />} />

          <Route
            path="/why-i-resisted-viking-for-years"
            element={<Whyiresistedviking />}
          />

          <Route
            path="/viking-cruise-resource-center"
            element={<VikingCruiseResourceCenter />}
          />

          <Route path="/donor-river-cruises" element={<DonorRiverCruises />} />

          <Route path="/donor-safaris" element={<Donorsafaris />} />

          <Route
            path="/travel-programs-for-opera-companies"
            element={<TravelProgramsOperaCompanies />}
          />

          <Route
            path="/travel-programs-for-symphony-orchestras"
            element={<TravelProgramsSymphonyOrchestras />}
          />

          <Route
            path="/Travel-Programs-for-Theaters&Performing-Arts-Organizations"
            element={<Performingartstravel />}
          />

          <Route
            path="/why-travel-increases-donor-engagement-and-fundraising"
            element={<Whytraveldonorengagement />}
          />

          <Route path="/explora-vs-regent" element={<Exploravsregent />} />

          <Route
            path="/explora-vs-ritz-carlton-yacht-collection"
            element={<Exploravsritzcarlton />}
          />

          <Route path="/explora-vs-viking" element={<Exploravsviking />} />

          <Route path="/explora-vs-oceania" element={<Exploravsoceania />} />

          <Route path="/explora-vs-scenic" element={<Exploravsscenic />} />

          <Route path="/explora-vs-ponant" element={<Exploravsponant />} />

          <Route path="/explora-vs-crystal" element={<Exploravscrystal />} />

          <Route
            path="/private-equity-family-travel"
            element={<PrivateEquityFamilyTravel />}
          />

          <Route
            path="/family-legacy-travel"
            element={<FamilyLegacyTravel />}
          />

          <Route
            path="/multigenerational-luxury-travel"
            element={<MultigenerationalLuxuryTravel />}
          />

          <Route
            path="/family-office-travel-planning"
            element={<Familyofficetravelplanning />}
          />

          <Route
            path="/executive-family-retreats"
            element={<Executivefamilyretreats />}
          />

          <Route
            path="/family-governance-retreats"
            element={<Familygovernanceretreats />}
          />

          <Route
            path="/luxury-family-celebrations"
            element={<Luxuryfamilycelebrations />}
          />

          <Route
            path="/private-jet-concierge-travel"
            element={<Privatejetconciergetravel />}
          />

          <Route
            path="/private-villas-exclusive-resorts"
            element={<Privatevillasexclusiveresorts />}
          />

          <Route
            path="/safaris-expeditions-bucket-list-travel"
            element={<Safarisexpeditionsbucketlisttravel />}
          />

          <Route
            path="/luxury-wellness-retreats"
            element={<Luxurywellnessretreats />}
          />

          <Route
            path="/philanthropic-purpose-driven-travel"
            element={<Philanthropicpurposedriventravel />}
          />

          <Route
            path="/luxury-cruises-for-affluent-families"
            element={<Luxurycruisesforaffluentfamilies />}
          />

          <Route
            path="/international-family-adventures"
            element={<Internationalfamilyadventures />}
          />

          <Route
            path="/business-milestone-liquidity-event-travel"
            element={<Businessmilestoneliquidityeventtravel />}
          />

          <Route
            path="/privacy-security-travel-planning"
            element={<Privacysecuritytravelplanning />}
          />

          <Route
            path="/building-stronger-families-through-travel"
            element={<Buildingstrongerfamiliesthroughtravel />}
          />

          <Route
            path="/scenic-luxury-yacht-guide"
            element={<Scenicluxuryyachtguide />}
          />

          <Route
            path="/scenic-eclipse-reviews"
            element={<Sceniceclipsereviews />}
          />

          <Route
            path="/scenic-eclipse-ii-reviews"
            element={<Sceniceclipseiireviews />}
          />

          <Route path="/scenic-vs-ponant" element={<ScenicvsPonant />} />

          <Route path="/scenic-vs-seabourn" element={<ScenicVsSeabourn />} />

          <Route path="/is-scenic-worth-it" element={<IsScenicWorthIt />} />

          <Route
            path="/what-is-included-on-scenic"
            element={<Whatisincludedonscenic />}
          />

          <Route
            path="/scenic-mediterranean-cruises"
            element={<Scenicmediterraneancruises />}
          />

          <Route
            path="/scenic-iceland-cruises"
            element={<Scenicicelandcruises />}
          />

          <Route
            path="/scenic-greenland-cruises"
            element={<ScenicGreenlandCruises />}
          />

          <Route path="/scenic-food-review" element={<Scenicfoodreview />} />

          <Route path="/scenic-cabins-guide" element={<Sceniccabinsguide />} />

          <Route path="/best-scenic-suites" element={<Bestscenicsuites />} />

          <Route
            path="/scenic-helicopter-experience"
            element={<ScenicHelicopterExperience />}
          />

          <Route
            path="/scenic-submarine-experience"
            element={<ScenicSubmarineExperience />}
          />

          <Route
            path="/best-expedition-cruises"
            element={<BestExpeditionCruises />}
          />

          <Route
            path="/best-luxury-expedition-cruises"
            element={<BestLuxuryExpeditionCruises />}
          />

          <Route
            path="/uniworld-river-cruises"
            element={<UniworldRiverCruises />}
          />
          <Route
            path="/uniworld-river-cruises-review"
            element={<UniworldRiverCruisesReview />}
          />

          <Route
            path="/uniworld-river-cruises/cruise-and-rail"
            element={<Uniworldcruiseandrailjourneys />}
          />

          <Route
            path="/uniworld-river-cruises/rhine"
            element={<Uniworldrhinerivercruises />}
          />

          <Route
            path="/uniworld-river-cruises/whats-included/"
            element={<WhatIsIncludedOnUniworld />}
          />

          <Route
            path="/uniworld-river-cruises/cost-deals/"
            element={<UniworldRiverCruiseCost />}
          />

          <Route
            path="/uniworld-river-cruises/is-uniworld-worth-it/"
            element={<IsUniworldWorthIt />}
          />

          <Route
            path="/uniworld-river-cruises/ships-suites/"
            element={<UniworldShipsSuites />}
          />

          <Route
            path="/uniworld-river-cruises/danube"
            element={<Uniworlddanuberivercruises />}
          />

          <Route
            path="/uniworld-river-cruises/seine"
            element={<Uniworldseinerivercruises />}
          />

          <Route
            path="/uniworld-river-cruises/rhone-saone"
            element={<Uniworldrhonesaonerivercruises />}
          />

          <Route
            path="/uniworld-river-cruises/bordeaux"
            element={<Uniworldbordeauxrivercruises />}
          />

          <Route
            path="/uniworld-river-cruises/cabin-categories/"
            element={<UniworldCabinCategories />}
          />

          <Route
            path="/uniworld-river-cruises/best-cabins/"
            element={<UniworldBestCabins />}
          />

          <Route
            path="/uniworld-river-cruises/best-itineraries/"
            element={<UniworldBestItineraries />}
          />

          <Route
            path="/uniworld-river-cruises/first-time-guide/"
            element={<FirstTimeUniworldRiverCruiseGuide />}
          />

          <Route
            path="/uniworld-river-cruises/italy-venice"
            element={<UniworldVeniceItalyRiverCruises />}
          />

          <Route
            path="/uniworld-river-cruises/egypt-nile"
            element={<UniworldEgyptNileRiverCruises />}
          />

          <Route
            path="/uniworld-river-cruises/uniworld-vs-avalon"
            element={<Uniworldvsavalonwaterways />}
          />

          <Route
            path="/uniworld-river-cruises/uniworld-vs-tauck"
            element={<Uniworldvstauckrivercruises />}
          />

          <Route
            path="/uniworld-river-cruises/uniworld-vs-riverside"
            element={<Uniworldvsriversideluxurycruises />}
          />

          <Route
            path="/uniworld-river-cruises/food-dining/"
            element={<UniworldFoodDining />}
          />

          <Route
            path="/uniworld-river-cruises/dress-code-packing/"
            element={<UniworldDressCodePacking />}
          />

          <Route
            path="/uniworld-river-cruises/airfare-transfers/"
            element={<UniworldAirfareTransfers />}
          />

          <Route
            path="/uniworld-river-cruises/solo-travel/"
            element={<UniworldSoloTravel />}
          />

          <Route
            path="/uniworld-river-cruises/family-cruises/"
            element={<UniworldFamilyCruises />}
          />

          <Route
            path="/uniworld-river-cruises/christmas-markets/"
            element={<UniworldChristmasMarketCruises />}
          />

          <Route
            path="/uniworld-river-cruises/uniworld-vs-scenic"
            element={<UniworldvsScenicRiverCruises />}
          />

          <Route
            path="/uniworld-river-cruises/uniworld-vs-amawaterways"
            element={<UniworldvsAmaWaterways />}
          />

          <Route path="/celebrity-cruises" element={<CelebrityCruises />} />

          <Route
            path="/celebrity-cruises/whats-included"
            element={<WhatsIncludedCelebrityCruise />}
          />

          <Route
            path="/celebrity-cruises/ships"
            element={<CelebrityCruiseShipsCompleteFleetGuide />}
          />

          <Route
            path="/celebrity-cruises/staterooms-suites"
            element={<CelebrityStateroomsSuitesGuide />}
          />

          <Route
            path="/celebrity-cruises/the-retreat"
            element={<CelebrityCruisesTheRetreat />}
          />

          <Route
            path="/celebrity-cruises/all-included"
            element={<CelebrityAllIncluded />}
          />

          <Route
            path="/celebrity-cruises/drink-packages"
            element={<CelebrityDrinkPackages />}
          />

          <Route
            path="/celebrity-cruises/dining"
            element={<CelebrityCruisesDining />}
          />

          <Route
            path="/celebrity-cruises/edge-series"
            element={<CelebrityEdgeSeriesShipsGuide />}
          />

          <Route
            path="/celebrity-cruises/faqs"
            element={<CelebrityCruisesFAQs />}
          />

          <Route
            path="/celebrity-cruises/why-book-with-us"
            element={<WhyBookCelebrityWithTripsAndShips />}
          />

          <Route
            path="/celebrity-cruises/celebrity-vs-royal-caribbean"
            element={<CelebrityCruisesVsRoyalCaribbean />}
          />

          <Route
            path="/celebrity-cruises/celebrity-vs-princess"
            element={<CelebrityCruisesVsPrincess />}
          />

          <Route
            path="/celebrity-cruises/ships/celebrity-xcel"
            element={<Celebrityxcelcruiseshipguide />}
          />

          <Route
            path="/celebrity-cruises/ships/celebrity-ascent"
            element={<Celebrityascentcruiseshipguide />}
          />

          <Route
            path="/celebrity-cruises/ships/celebrity-beyond"
            element={<Celebritybeyondcruiseshipguide />}
          />

          <Route
            path="/celebrity-cruises/ships/celebrity-apex"
            element={<Celebrityapexcruiseshipguide />}
          />

          <Route
            path="/celebrity-cruises/ships/celebrity-edge"
            element={<Celebrityedgecruiseshipguide />}
          />

          <Route
            path="/celebrity-cruises/edge-vs-solstice-series"
            element={<Celebrityedgevssolsticeseries />}
          />

          <Route
            path="/celebrity-cruises/river-cruises"
            element={<Celebrityrivercruises />}
          />

          <Route
            path="/celebrity-cruises/river-cruises/rhine"
            element={<Celebrityrhinerivercruises />}
          />

          <Route
            path="/celebrity-cruises/river-cruises/danube"
            element={<Celebritydanuberivercruises />}
          />

          <Route
            path="/celebrity-cruises/galapagos"
            element={<Celebritygalapagoscruises />}
          />

          <Route
            path="/celebrity-cruises/alaska"
            element={<Celebrityalaskacruises />}
          />

          <Route
            path="/celebrity-cruises/mediterranean"
            element={<Celebritymediterraneancruises />}
          />

          <Route
            path="/celebrity-cruises/caribbean"
            element={<Celebritycaribbeancruises />}
          />

          <Route
            path="/celebrity-cruises/aquaclass-vs-concierge-class"
            element={<Celebrityaquaclassvsconciergeclass />}
          />

          <Route
            path="/celebrity-cruises/infinite-veranda"
            element={<Celebrityinfiniteveranda />}
          />

          <Route
            path="/celebrity-cruises/offers-loyalty"
            element={<Celebrityoffersloyalty />}
          />

          <Route
            path="/celebrity-cruises/request-a-quote"
            element={<RequestCelebrityCruiseQuote />}
          />

          <Route
            path="/amawaterways-ultimate-guide"
            element={<AmaWaterwaysUltimateGuide />}
          />

          <Route
            path="/ritz-carlton-yacht-collection"
            element={<RitzCarltonYachtCollection />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-cost"
            element={<RitzCarltonYachtCollectionCost />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-included"
            element={<RitzCarltonYachtCollectionIncluded />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-reviews"
            element={<RitzCarltonYachtCollectionReviews />}
          />

          <Route
            path="/ritz-carlton-evrima-vs-ilma-vs-luminara"
            element={<RitzCarltonEvrimaVsIlmaVsLuminara />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-vs-explora-journeys"
            element={<RitzCarltonVsExploraJourneys />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-vs-seabourn"
            element={<RitzCarltonVsSeabourn />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-dress-code"
            element={<RitzCarltonYachtCollectionDressCode />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-families-children"
            element={<RitzCarltonYachtCollectionFamiliesChildren />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-marriott-bonvoy-points"
            element={<RitzCarltonMarriottBonvoyPoints />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-suites"
            element={<RitzCarltonYachtCollectionSuites />}
          />

          <Route
            path="/ritz-carlton-yacht-shore-excursions-included"
            element={<RitzCarltonYachtShoreExcursionsIncluded />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-for-people-who-dont-like-cruises"
            element={<RitzCarltonYachtForNonCruisers />}
          />

          <Route
            path="/ritz-carlton-yacht-cruises-from-miami"
            element={<RitzCarltonYachtCruisesFromMiami />}
          />

          <Route
            path="/ritz-carlton-yacht-caribbean-cruises"
            element={<RitzCarltonYachtCaribbeanCruises />}
          />

          <Route
            path="/ritz-carlton-yacht-cruises/travel-advisor"
            element={<RitzCarltonYachtTravelAdvisor />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-travel-advisor-florida"
            element={<RitzCarltonYachtTravelAdvisorFlorida />}
          />

          <Route
            path="/ritz-carlton-yacht-collection-travel-advisor-orlando"
            element={<RitzCarltonYachtTravelAdvisorOrlando />}
          />

          <Route
            path="/how-to-choose-right-ritz-carlton-yacht-suite-itinerary"
            element={<HowToChooseRightRitzCarltonYachtSuiteItinerary />}
          />

          <Route
            path="/luxury-solo-womens-travel/women-only-tours"
            element={<WomenOnlyTours />}
          />
          <Route
            path="/luxury-solo-womens-travel/women-over-50"
            element={<WomenOver50 />}
          />
          <Route
            path="/luxury-solo-womens-travel/best-destinations"
            element={<BestDestinations />}
          />
          <Route
            path="/luxury-solo-womens-travel/solo-river-cruises"
            element={<SoloRiverCruises />}
          />
          <Route
            path="/luxury-solo-womens-travel/travel-safety"
            element={<TravelSafety />}
          />
          <Route
            path="/luxury-solo-womens-travel/single-supplement-cruises"
            element={<SingleSupplementCruises />}
          />
          <Route
            path="/luxury-solo-womens-travel/solo-vs-group-travel"
            element={<SoloVsGroupTravel />}
          />
          <Route
            path="/luxury-solo-womens-travel/solo-african-safaris"
            element={<SoloAfricanSafaris />}
          />

          {/* --- Crystal Cruises Pages --- */}
          <Route path="/crystal-cruises" element={<CrystalCruises />} />
          <Route path="/crystal-cruises/cost" element={<CrystalCruisesCost />} />
          <Route path="/crystal-cruises/whats-included" element={<CrystalCruisesWhatsIncluded />} />
          <Route path="/crystal-cruises/is-it-worth-it" element={<CrystalCruisesWorthIt />} />
          <Route path="/crystal-cruises/serenity-vs-symphony" element={<CrystalSerenityVsSymphony />} />
          <Route path="/crystal-cruises/crystal-vs-regent" element={<CrystalVsRegent />} />
          <Route path="/crystal-cruises/dress-code" element={<CrystalDressCode />} />
          <Route path="/crystal-cruises/suites" element={<CrystalSuites />} />
          <Route path="/crystal-cruises/dining" element={<CrystalDining />} />
          <Route path="/crystal-cruises/crystal-vs-silversea" element={<CrystalVsSilversea />} />
          <Route path="/crystal-cruises/crystal-serenity" element={<CrystalSerenityGuide />} />
          <Route path="/crystal-cruises/crystal-symphony" element={<CrystalSymphonyGuide />} />
          <Route path="/crystal-cruises/itineraries" element={<CrystalCruisesItineraries />} />

          {/* --- Princess Cruises Pages --- */}
          <Route path="/princess-cruises" element={<PrincessCruisesGuide />} />
          <Route path="/princess-cruises/cost" element={<PrincessCruisesCost />} />
          <Route path="/princess-cruises/whats-included" element={<PrincessCruisesWhatsIncluded />} />
          <Route path="/princess-cruises/plus-vs-premier" element={<PrincessCruisesPlusVsPremier />} />
          <Route path="/princess-cruises/princess-plus" element={<PrincessCruisesPlus />} />
          <Route path="/princess-cruises/princess-premier" element={<PrincessCruisesPremier />} />
          <Route path="/princess-cruises/ships" element={<PrincessCruisesShips />} />
          <Route path="/princess-cruises/ship-classes" element={<PrincessCruisesShipClasses />} />
          <Route path="/princess-cruises/staterooms-and-suites" element={<PrincessCruisesStateroomsSuites />} />
          <Route path="/princess-cruises/balcony-vs-mini-suite" element={<PrincessCruisesBalconyVsMiniSuite />} />
          <Route path="/princess-cruises/reserve-vs-sanctuary-collection" element={<PrincessCruisesReserveVsSanctuary />} />
          <Route path="/princess-cruises/alaska" element={<PrincessCruisesAlaska />} />
          <Route path="/princess-cruises/alaska-cruisetours" element={<PrincessCruisesAlaskaCruisetours />} />
          <Route path="/princess-cruises/voyage-of-the-glaciers-vs-inside-passage" element={<PrincessCruisesVoyageOfGlaciersVsInsidePassage />} />
          <Route path="/princess-cruises/alaska-departure-ports" element={<PrincessCruisesAlaskaDeparturePorts />} />
          <Route path="/princess-cruises/dining" element={<PrincessCruisesDining />} />
          <Route path="/princess-cruises/drink-packages" element={<PrincessCruisesDrinkPackages />} />
          <Route path="/princess-cruises/wifi" element={<PrincessCruisesWiFi />} />
          <Route path="/princess-cruises/medallion-and-app" element={<PrincessCruisesMedallionApp />} />
          <Route path="/princess-cruises/gratuities" element={<PrincessCruisesGratuities />} />
          <Route path="/princess-cruises/dress-code" element={<PrincessCruisesDressCode />} />
          <Route path="/princess-cruises/princess-vs-celebrity" element={<PrincessCruisesVsCelebrity />} />
          <Route path="/princess-cruises/princess-vs-holland-america-alaska" element={<PrincessCruisesVsHollandAmerica />} />
          <Route path="/princess-cruises/princess-vs-royal-caribbean" element={<PrincessCruisesVsRoyalCaribbean />} />
          <Route path="/princess-cruises/families" element={<PrincessCruisesFamilies />} />
          <Route path="/princess-cruises/accessibility" element={<PrincessCruisesAccessibility />} />
          <Route path="/princess-cruises/solo-travelers" element={<PrincessCruisesSoloTravelers />} />
          <Route path="/princess-cruises/mediterranean" element={<PrincessCruisesMediterranean />} />
          <Route path="/princess-cruises/caribbean" element={<PrincessCruisesCaribbean />} />
          <Route path="/princess-cruises/world-cruises" element={<PrincessCruisesWorldCruises />} />
          <Route path="/princess-cruises/captains-circle" element={<PrincessCruisesCaptainsCircle />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
