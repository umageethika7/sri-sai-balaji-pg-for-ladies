"use client";

import { useEffect, useRef } from "react";
import { MAPS_URL, PG_LOCATION } from "@/lib/site";
import styles from "./LocationMap.module.css";

const MARKER_HTML = `<span class="${styles.locationMapPin}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2Z"/></svg></span>`;

const POPUP_HTML = `<p class="${styles.locationMapPopupTitle}">Sri Sai Balaji Luxury PG for Ladies</p>
<p>14/6, 29th Main Road, BTM 2nd Stage, Kuvempu Nagar, Bengaluru 560076</p>
<p>Ground floor · Right side gate</p>`;

/**
 * Interactive map (Leaflet with OpenStreetMap tiles). The pink marker is
 * a real map marker at the PG's coordinates, so it stays on the PG while the
 * map is zoomed, dragged or resized. Clicking it opens the PG's details.
 */
export default function LocationMap() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mapRef.current;
    if (!container) return;
    let disposed = false;
    let cleanup = () => {};

    // Leaflet and the map tiles load only when the map is about to scroll into view, so they do not
    // slow the first load of the page. Leaflet touches `window`, so it is imported in the browser only.
    const load = () => import("leaflet").then(({ default: L }) => {
      if (disposed) return;
      const map = L.map(container, {
        center: [PG_LOCATION.lat, PG_LOCATION.lng],
        zoom: 16,
        // Page scrolling stays with the page; zoom with the buttons, a double-click or a pinch.
        scrollWheelZoom: false,
        zoomControl: false,
        attributionControl: false,
      });
      // OpenStreetMap's licence requires this credit to stay visible; the "Leaflet" prefix is optional and dropped.
      L.control.attribution({ prefix: false, position: "bottomright" }).addTo(map);
      L.control.zoom({ position: "bottomright" }).addTo(map);

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      // The marker's centre is the PG's position; Leaflet keeps it there at every zoom.
      const marker = L.marker([PG_LOCATION.lat, PG_LOCATION.lng], {
        icon: L.divIcon({ className: styles.locationMapMarker, html: MARKER_HTML, iconSize: [44, 44], iconAnchor: [22, 22] }),
        keyboard: true,
        riseOnHover: true,
      })
        .addTo(map)
        .bindPopup(POPUP_HTML, {
          className: styles.locationMapPopup,
          offset: [0, -14],
          // Never wider than the map, so the close button always stays on screen.
          maxWidth: Math.min(280, container.clientWidth - 48),
          autoPanPadding: [20, 20],
        });
      marker.getElement()?.setAttribute("aria-label", "Show Sri Sai Balaji PG details");

      // A full-screen toggle, matching the control the previous map offered.
      const FullScreen = L.Control.extend({
        onAdd() {
          const button = L.DomUtil.create("button", styles.locationMapFullscreen);
          button.type = "button";
          button.setAttribute("aria-label", "Toggle full screen map");
          button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;
          L.DomEvent.disableClickPropagation(button);
          L.DomEvent.on(button, "click", () => {
            const frame = container.parentElement!;
            if (document.fullscreenElement) document.exitFullscreen();
            else frame.requestFullscreen?.();
          });
          return button;
        },
      });
      new FullScreen({ position: "bottomright" }).addTo(map);

      const resize = new ResizeObserver(() => map.invalidateSize());
      resize.observe(container);
      cleanup = () => {
        resize.disconnect();
        map.remove();
      };
    });

    const nearView = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        nearView.disconnect();
        load();
      },
      { rootMargin: "800px 0px" },
    );
    nearView.observe(container);

    return () => {
      disposed = true;
      nearView.disconnect();
      cleanup();
    };
  }, []);

  return (
    <div className={styles.locationMap} id="property-map">
      <div className={styles.locationMapCanvas} ref={mapRef} role="region" aria-label="Map of Sri Sai Balaji Luxury PG for Ladies, 29th Main Road, BTM 2nd Stage">
        <noscript>
          <a href={MAPS_URL}>Open the location in Google Maps</a>
        </noscript>
      </div>
      <div className={styles.locationMapCard}>
        <span className={styles.locationMapCardIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5a1.5 1.5 0 0 1 1.5 1.5V21M2.5 21h19M8 8h3M8 12h3M8 16h3" />
          </svg>
        </span>
        <div>
          <p className={styles.locationMapCardTitle}>Sri Sai Balaji Luxury PG for Ladies</p>
          <p>Your home in BTM 2nd Stage, Bengaluru.</p>
        </div>
      </div>
    </div>
  );
}
