import React, { useEffect, useState } from "react";
import Home from "./Home";
import { WebsiteContent, WebsiteContentContext } from "../hooks/useWebsiteContent";

export default function Preview() {
  const [content, setContent] = useState<WebsiteContent | null>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "UPDATE_CONTENT") {
        setContent(event.data.content);
      }
    };

    window.addEventListener("message", handleMessage);

    // Tell parent that we are ready to receive content
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PREVIEW_READY" }, "*");
    }

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <WebsiteContentContext.Provider value={{ content }}>
      <Home />
    </WebsiteContentContext.Provider>
  );
}
