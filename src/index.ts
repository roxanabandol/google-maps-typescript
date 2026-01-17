import { CustomMap } from "./CustomMap";
import { User } from "./User";
import { Company } from "./Company";

const loadGoogleMaps = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.GOOGLE_MAPS_API_KEY}`;

    script.async = true;
    script.defer = true;

    script.onload = () => resolve();
    script.onerror = reject;

    document.head.appendChild(script);
  });
};

loadGoogleMaps().then(() => {
  const user = new User();
  const company = new Company();
  const customMap = new CustomMap("map");

  customMap.addMarker(user);
  customMap.addMarker(company);
});
