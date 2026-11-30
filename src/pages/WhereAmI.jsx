import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import {
  SiApacheairflow,
  SiGooglecloud,
  SiDbt,
  SiGooglebigquery,
} from "react-icons/si";

import { FaSatellite, FaStream } from "react-icons/fa";

import WhereAmIEltImage from "../assets/images/WhereAmIELT.png";

const LOCATION_API =
  "https://whereami-location-api-322614546812.us-central1.run.app/";

export default function WhereAmI() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    let active = true;

    const fetchLocation = async () => {
      try {
        const response = await fetch(LOCATION_API);

        if (!response.ok) {
          throw new Error("Location unavailable");
        }

        const data = await response.json();

        if (active) {
          setLocation(data);
          setError(false);
        }
      } catch (err) {
        console.error("Error fetching location:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchLocation();

    const interval = setInterval(fetchLocation, 5 * 60 * 1000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Navbar />

      <main className="pt-20 max-w-6xl mx-auto px-4 space-y-16">
        <section className="text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-400">
            Where Am I?
          </h1>

          <div className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto space-y-4">
            <p>Where am I located?</p>
            <p>
              This project visualizes my location and provides relevant
              information based on my real-time streamed geographic position.
            </p>
          </div>

          <br />

          {/* Technologies */}
          <div className="flex flex-wrap justify-center gap-6 text-4xl">
            <div className="flex flex-col items-center">
              <FaSatellite className="text-blue-400" />
              <span className="text-sm mt-2 text-gray-300">GPS</span>
            </div>

            <div className="flex flex-col items-center">
              <SiGooglecloud className="text-blue-600" />
              <span className="text-sm mt-2 text-gray-300">GCP</span>
            </div>

            <div className="flex flex-col items-center">
              <SiApacheairflow className="text-red-400" />
              <span className="text-sm mt-2 text-gray-300">Airflow</span>
            </div>

            <div className="flex flex-col items-center">
              <SiDbt className="text-orange-400" />
              <span className="text-sm mt-2 text-gray-300">DBT</span>
            </div>

            <div className="flex flex-col items-center">
              <SiGooglebigquery className="text-blue-300" />
              <span className="text-sm mt-2 text-gray-300">BigQuery</span>
            </div>

            <div className="flex flex-col items-center">
              <FaStream className="text-green-400" />
              <span className="text-sm mt-2 text-gray-300">Streaming</span>
            </div>
          </div>

          {/* Current location card */}
          <div className="max-w-2xl mx-auto mt-10">
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-7 md:p-9 shadow-2xl">
              <div className="absolute -top-20 -right-20 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      loading
                        ? "bg-yellow-400 animate-pulse"
                        : error
                          ? "bg-red-400"
                          : "bg-green-400 animate-pulse"
                    }`}
                  />

                  <span className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold">
                    {loading
                      ? "Locating..."
                      : error
                        ? "Connection unavailable"
                        : "Live location"}
                  </span>
                </div>

                <div className="text-5xl md:text-6xl mb-5">📍</div>

                <p className="text-sm text-gray-400 mb-2">
                  Currently located in
                </p>

                <h2 className="text-3xl md:text-4xl font-bold text-blue-400 mb-5">
                  {loading
                    ? "Detecting location..."
                    : error
                      ? "Location unavailable"
                      : location?.city || "Unknown location"}
                </h2>

                {location?.last_updated && !error && (
                  <p className="text-sm text-gray-500">
                    Last updated:{" "}
                    {new Date(location.last_updated).toLocaleString()}
                  </p>
                )}

                <div className="mt-7 pt-5 border-t border-gray-700 flex items-center justify-center gap-2 text-gray-400 text-sm">
                  <span>Powered by</span>
                  <SiGooglecloud className="text-blue-400 text-lg" />
                  <span className="font-medium text-gray-300">
                    Google Cloud
                  </span>
                  <span className="text-gray-600">·</span>
                  <span>BigQuery</span>
                </div>
              </div>
            </div>
          </div>

          <br />
          <br />

          {/* First Looker Studio report */}
          <div className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto space-y-4">
            <p>Summary of my displacements and petrol costs over time.</p>
          </div>
          <div
            className="w-full mt-8"
            style={{ position: "relative", paddingBottom: "58.25%", height: 0 }}
          >
            <iframe
              src="https://datastudio.google.com/embed/reporting/ed54624a-2476-40f6-a4ea-3d913e6f3fab/page/NpE2F"
              title="NowNews Report"
              frameBorder="0"
              allowFullScreen
              sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          </div>

          <br />
          <br />

          {/* First Looker Studio report */}
          <div className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto space-y-4">
            <p>
              Heatmap of my most visited locations and the time spent in each of
              them.
            </p>
          </div>

          {/* Second Looker Studio report */}
          <div
            className="w-full mt-8"
            style={{ position: "relative", paddingBottom: "58.25%", height: 0 }}
          >
            <iframe
              src="https://datastudio.google.com/embed/reporting/469e79da-193d-475d-aedc-5563bdece217/page/dyXCG"
              title="NowNews Report"
              frameBorder="0"
              allowFullScreen
              sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          </div>

          <br />
          <br />

          {/* GitHub Project */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 text-center">
            <h3 className="text-lg font-medium mb-4 text-gray-100">
              GitHub Repository
            </h3>

            <p className="text-gray-300 mb-4">
              You can find the full code and implementation details of this
              project on GitHub.
            </p>

            <a
              href="https://github.com/fjaviermelero/WhereAmI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl shadow-md hover:bg-blue-600 transition-colors duration-300"
            >
              View on GitHub
            </a>
          </div>
          <br />

          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 text-center">
            <h3 className="text-lg font-medium mb-4 text-gray-100">
              How does it work?
            </h3>
            <img
              src={WhereAmIEltImage}
              alt="Where Am I ELT"
              className="mx-auto w-full max-w-4xl h-auto rounded-lg"
            ></img>

            <br />

            <p className="text-gray-300 mb-4">
              My position is streamed in real-time by a movile app and sent to a
              Python API (FastAPI) running on premise on a server. The API
              receives the data and publishes it in a Pub/Sub topic in Google
              Cloud.
              <br />
              <br />
              Big Query (Staging) is subscribed to the Pub/Sub topic and
              receives the data in real time, storing it in a staging (bronze)
              table. This table can be queried by a Google Cloud Run Function to
              identify the city where I am currently located and expose the
              information on an API that can be consumed by the front-end of
              this project.
              <br />
              <br />
              DBT cleans and transforms the raw data from the staging table into
              a structured format, saving it in a production (silver) table.
              Finally, DBT transforms the data into a final (gold) table
              containing the relevant information to be visualized in Looker
              Studio (formerly Google Data Studio).
              <br />
              <br />
              The entire ELT process is orchestrated using Apache Airflow,
              running on an on-premises Ubuntu server that I built myself.
            </p>
          </div>
        </section>
      </main>

      <br />
      <Footer />
    </div>
  );
}
