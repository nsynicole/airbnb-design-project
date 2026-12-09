import { useEffect, useState } from "react";
import HomePage from "../my-website/pages/HomePage";
import ListingDetailPage from "../my-website/pages/ListingDetailPage";

function getRoute(): string {
  if (typeof window === "undefined") return "/";
  const hash = window.location.hash.replace("#", "") || "/";
  const route = hash.split("?")[0];
  return route || "/";
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  if (route === "/listing") {
    return <ListingDetailPage />;
  }

  return <HomePage />;
}
