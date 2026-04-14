import { useEffect } from 'react';

const ChatbaseChatbot = () => {
  useEffect(() => {
    // 1. Check if the script has already been loaded to prevent duplicate tags
    if (window.chatbase && window.chatbase("getState") === "initialized") {
      return; // Exit early if already initialized
    }

    // 2. Setup the proxy object exactly as the original script does
    window.chatbase = (...args) => {
      if (!window.chatbase.q) {
        window.chatbase.q = [];
      }
      window.chatbase.q.push(arguments);
    };

    window.chatbase = new Proxy(window.chatbase, {
      get(target, prop) {
        if (prop === "q") {
          return target.q;
        }
        return (...args) => target(prop, ...args);
      }
    });

    // 3. Define the function to create and append the script tag
    const onLoadScript = () => {
      const script = document.createElement("script");
      script.src = "https://www.chatbase.co/embed.min.js";
      // This is the unique ID from your script, keep it as is
      script.id = "S5_84wdoYR7AWOgLk_wVH";
      script.domain = "www.chatbase.co";
      // You can also add async/defer for better performance
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    };

    // 4. Load the script either immediately or on window load
    if (document.readyState === "complete") {
      onLoadScript();
    } else {
      window.addEventListener("load", onLoadScript);
    }

    // 5. Cleanup function (optional, but good practice in some scenarios)
    return () => {
      // You could theoretically remove the script tag here, but
      // for an embedded chatbot, it's often best to leave it loaded
      // to avoid weird initialization issues if the user navigates back and forth.
    };
  }, []); // The empty dependency array ensures this effect runs ONLY ONCE on mount

  // This component doesn't render anything visible itself; it only loads the script
  return null;
};

export default ChatbaseChatbot;