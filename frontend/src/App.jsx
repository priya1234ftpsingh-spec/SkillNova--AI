import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Bot from "./component/Bot";
import Landing from "./pages/landing";

function App() {
  const [showChat, setShowChat] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {showChat ? (
        <motion.div
          key="chat"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="h-screen"
        >
          <Bot onHome={() => setShowChat(false)} />
        </motion.div>
      ) : (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Landing onStart={() => setShowChat(true)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
