import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";

const AIChatFloatingButton = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const goToAIChat = () => navigate("/nutrition-chat");

  return (
    <button
      onClick={goToAIChat}
      className={`fixed bottom-24 right-4 z-50 md:hidden transition-all duration-300 ease-in-out
        ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"}
        bg-[#4a8c36] hover:bg-[#5fba44] text-white p-3 rounded-full shadow-lg`}
    >
      <MessageCircle className="h-5 w-5" />
    </button>
  );
};

export default AIChatFloatingButton;
