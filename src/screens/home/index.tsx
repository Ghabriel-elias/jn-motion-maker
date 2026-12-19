import { ConfigProvider } from "antd";

import { lightTheme } from "@/style/theme";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Faq } from "./components/Faq";
import { FloatingActions } from "./components/FloatingActions";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Occasions } from "./components/Occasions";
import { Process } from "./components/Process";
import { QuoteForm } from "./components/QuoteForm";
import { Reels } from "./components/Reels";
import { Services } from "./components/Services";
import { VideoModal } from "./components/VideoModal";
import { styles } from "./style";
import { useHome } from "./useHome";

export default function HomeScreen() {
  const { playingReel, playFeaturedReel, playReel, closeReel } = useHome();

  return (
    <>
      <a href="#conteudo" className={styles.skipLink}>
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero onPlay={playFeaturedReel} />
        <Marquee />
        <Services />
        <Reels onPlay={playReel} />
        <Occasions />
        <Process />
        <About />
        <Faq />
        <ConfigProvider theme={lightTheme}>
          <QuoteForm />
        </ConfigProvider>
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <VideoModal reel={playingReel} onClose={closeReel} />
    </>
  );
}
