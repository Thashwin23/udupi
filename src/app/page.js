"use client";
import React, { useState } from "react";
import axios from "axios";
import { ArrowRight, ArrowRotateRight, Star1 } from "iconsax-react";

function APKDownloader() {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const S3_APK_URL =
    "https://tenera.s3.us-west-2.amazonaws.com/app-release.apk";

  const handleDownload = () => {
    setIsDownloading(true);
    axios({
      url: S3_APK_URL,
      method: "GET",
      responseType: "blob", // Ensure the response is a binary large object
      headers: {
        "Content-Type": "application/octet-stream", // Inform the server of the content type
      },
      onDownloadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setDownloadProgress(percentCompleted); // Update progress state
        }
      },
    })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "app-release.apk"); // Ensure correct filename
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        setDownloadProgress(0); // Reset progress
      })
      .catch((error) => {
        console.error("Download failed:", error);
      })
      .finally(() => {
        setIsDownloading(false);
      });
  };

  return (
    <div className="mx-0 w-full px-6 py-8 md:px-12 min-h-[99vh]  bg-gray-50 shadow-lg">
      {/* App Logo and Title */}
      <div className="flex items-start mb-4">
        {downloadProgress == 0 ? (
          <img
            src="https://lh3.googleusercontent.com/aGLlEBUTdwFiebquVeR0iv4iAcUNMOnX7PNildjDL7UPPzIyPCYBALgRTmfjD_vxPA"
            alt="App Logo"
            className="w-20 h-20 rounded-xl mr-4"
          />
        ) : (
          <ArrowRotateRight className="animate-spin" size={60} />
        )}
        <div>
          <h2 className="text-gray-800 text-2xl font-bold">
            Tenera™️: Dealer App
          </h2>
          <p className="text-md font-bold text-green-700">Tikanga</p>
          <p className="text-sm text-gray-500">In-app purchases</p>
        </div>
      </div>

      {/* Ratings and Downloads */}
      <div className="grid grid-cols-3 justify-between text-sm text-gray-600 mb-4">
        <div className="flex flex-col items-center border-r-2">
          <div className="flex gap-1 items-center">
            <span className="text-xl font-bold">4.6</span>
            <Star1 color="#4b5563" size={18} />
          </div>
          <div> 5 reviews</div>
        </div>

        <div className="flex flex-col items-center border-r-2">
          <div className="text-xl font-bold">10+</div>
          <div> Downloads</div>
        </div>

        <div className="flex flex-col items-center ">
          <div className="text-xl font-bold">13+</div>
          <p>Rated for 13+</p>
        </div>
      </div>

      {/* Install Button */}
      <button
        onClick={handleDownload}
        className="w-full py-3 mt-2 bg-green-600 text-white font-bold text-md rounded-md hover:bg-green-700"
        disabled={isDownloading}
      >
        {isDownloading ? `Downloading... ${downloadProgress}%` : "Install"}
      </button>

      {isDownloading && (
        <div className="mt-2 text-sm text-gray-600">
          Download in progress. Please wait...
        </div>
      )}

      {/* Wishlist Option */}
      <div className="flex items-center justify-center mt-3 text-gray-600 text-sm cursor-pointer">
        <span className="mr-1">
          <Star1 />
        </span>
        <span>Add to wishlist</span>
      </div>

      {/* Mock Screenshot Images */}
      <div className="w-full overflow-scroll py-3">
        <div className="flex justify-between mt-4 gap-2">
          <img
            src="https://i.ibb.co/m5D1B5L/Slide-16-9-1.png"
            alt="Screenshot 4"
            className="w-24 h-42 rounded-xl"
          />
          <img
            src="https://i.ibb.co/v1h90n4/Slide-16-9-2.png"
            alt="Screenshot 2"
            className="w-24 h-42 rounded-xl"
          />
          <img
            src="https://i.ibb.co/vDmn2yT/Slide-16-9-3.png"
            alt="Screenshot 3"
            className="w-24 h-42 rounded-xl"
          />
          <img
            src="https://i.ibb.co/cxnZts9/Slide-16-9-1.png"
            alt="Screenshot 1"
            className="w-24 h-42 rounded-xl"
          />
        </div>
      </div>
      <div className="flex flex-col mt-10 gap-3">
        <div className="flex flex-row items-center text-gray-800 justify-between w-full">
          <span className="text-xl font-bold">About this app</span>
          <ArrowRight color="#1f2937" size={26} />
        </div>
        <div className="w-[90%] text-gray-500">
          Tenera Dealer App enabled DKMUL dealers to place orders, create
          payments, view and download reports and manage the ice-cream
          distrubtion system.
        </div>
      </div>

      <div className="flex flex-col mt-10 gap-3">
        <div className="flex flex-row items-center text-gray-800 justify-between w-full">
          <span className="text-xl font-bold">App Details</span>
          <ArrowRight color="#1f2937" size={26} />
        </div>
        <div className="grid gap-y-3 grid-cols-2 just-fy-between text-gray-500">
          <span>Version</span>
          <span>1.0.2</span>
          <span>Developer</span>
          <span>Tikanga Pvt. Ltd</span>
          <span>Email</span>
          <span>hello@tikanga.in</span>
          <span>Releaesed on</span>
          <span>15 Nov 2024</span>
        </div>
      </div>
    </div>
    // <div style={styles.card}>
    //   {/* App Logo and Title */}
    //   <div style={styles.header}>
    //     <img src="https://via.placeholder.com/50" alt="App Logo" style={styles.logo} />
    //     <div style={styles.appDetails}>
    //       <h2 style={styles.appTitle}>Rapchat: Auto Tune Music Maker</h2>
    //       <p style={styles.appPublisher}>Rapchat</p>
    //       <p style={styles.inAppPurchases}>In-app purchases</p>
    //     </div>
    //   </div>

    //   {/* Ratings and Downloads */}
    //   <div style={styles.stats}>
    //     <p style={styles.rating}><strong>4.6</strong> ⭐ | 50.1K reviews</p>
    //     <p style={styles.downloads}>1M+ Downloads</p>
    //     <p style={styles.age}>Teen</p>
    //   </div>

    //   {/* Install Button */}
    //   <button style={styles.installButton}>Install</button>

    //   {/* Wishlist Option */}
    //   <div style={styles.wishlist}>
    //     <span style={styles.wishlistIcon}>⭐</span>
    //     <span>Add to wishlist</span>
    //   </div>

    //   {/* Mock Screenshot Images */}
    //   <div style={styles.screenshots}>
    //     <img src="https://via.placeholder.com/100x200" alt="Screenshot 1" style={styles.screenshot} />
    //     <img src="https://via.placeholder.com/100x200" alt="Screenshot 2" style={styles.screenshot} />
    //     <img src="https://via.placeholder.com/100x200" alt="Screenshot 3" style={styles.screenshot} />
    //   </div>
    // </div>
  );
}

export default APKDownloader;
