import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ScrollProgress } from '../components/ScrollProgress';
import { ParticleField } from '../components/ParticleField';
import { LanguageProvider, LanguageToggle } from '../components/LanguageToggle';
import { ActSection } from '../components/ActSection';
import { Sher, Prose } from '../components/Sher';
import { GlitchTitle } from '../components/GlitchTitle';
import { SongButton } from '../components/SongButton';
import { ChevronDown } from 'lucide-react';

export default function StoryPage() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<'warm' | 'cold' | 'black'>('warm');

  // Simple scroll spy for background transition
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const act4 = document.getElementById('act-iv');
      const epilogue = document.getElementById('epilogue');
      
      if (epilogue && scrollPos > epilogue.offsetTop - window.innerHeight / 2) {
        setActiveSection('black');
      } else if (act4 && scrollPos > act4.offsetTop - window.innerHeight / 2) {
        setActiveSection('cold');
      } else {
        setActiveSection('warm');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <LanguageProvider>
      <div 
        className="min-h-screen transition-colors duration-1000 ease-in-out font-sans relative"
        style={{
          backgroundColor: 
            activeSection === 'warm' ? 'hsl(var(--background))' :
            activeSection === 'cold' ? '#0f172a' : // Deep slate background
            '#050505', // Near black for epilogue
        }}
      >
        <ScrollProgress />
        <LanguageToggle />
        <ParticleField active={activeSection === 'warm'} />

        {/* Cold Section Interference Overlay */}
        {activeSection === 'cold' && !shouldReduceMotion && (
          <div className="static-overlay" />
        )}

        <main className="relative z-10 w-full overflow-x-hidden">
          
          {/* HERO */}
          <section className="h-screen flex flex-col items-center justify-center relative px-6">
            <motion.div 
              className="text-center"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
            >
              <motion.h1 
                className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 text-foreground"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                The Last Call
              </motion.h1>
              
              <motion.div 
                className="font-sans text-sm md:text-base tracking-[0.3em] uppercase text-primary mb-16"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
              >
                Ninja & Hatodi
              </motion.div>
            </motion.div>

            <Sher 
              hi={[
                "Kuch log mausam ki tarah aate hain,",
                "aur kuch, mausam ban ke reh jaate hain..."
              ]}
              en={[
                "Some people come like seasons,",
                "and some become the season itself..."
              ]}
            />
            
            <div className="max-w-[680px] mx-auto text-center mt-8">
              <Prose
                hi="Ye kahani ek aise mausam ki hai, jo aaya toh phir kabhi gaya hi nahi."
                en="This is the story of one such season — that came, and never quite left."
              />
            </div>

            <motion.div 
              className="absolute bottom-12 text-primary/50"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2.5 }}
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown size={24} />
              </motion.div>
            </motion.div>
          </section>

          {/* ACT I */}
          <ActSection id="act-i">
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-12 text-primary/80">I. Chhat Ka Wo Raaz</h2>
            
            <Sher
              hi={[
                "Waqt kabhi kabhi khud thehar jaata hai, kisi nigaah ke ehsaan tale...",
                "Hebbal ki us chhat pe, ek shaam aisi thi, ke main dhoondhne gaya tha khud ko, aur mil gaya kisi aur ka aks."
              ]}
              en={[
                "Time itself sometimes stops, indebted to a single glance...",
                "On that rooftop in Hebbal, there was an evening where I went looking for myself, and found someone else's reflection instead."
              ]}
            />
            
            <div className="space-y-8">
              <Prose
                hi="Hebbal ki dhoop-chaon galiyon mein kuch aisa likha tha shayad, jo mujhe khud nahi pata tha. Main toh sirf ek presentation ki taiyari karne chhat par gaya tha—wahan kya pata tha ke waqt hi ruk jayega. Ek ladki, Reshma, khamoshi se ro rahi thi, aur uske paas khadi thi ek aur soorat—jise dekh kar lafzon ne saath chhod diya. Nazrein mili, aur jaise koi purana rishta yaad aa gaya ho, jo abhi shuru bhi nahi hua tha."
                en="Perhaps it was written somewhere in the light and shadow of Hebbal's lanes — something I didn't yet know about myself. I had only gone up to the rooftop to prepare a presentation. No one warned me that time would stop there. A girl named Reshma was crying quietly, and standing beside her was another face — one that took every word I had. Our eyes met, and it felt like the memory of a bond that hadn't yet begun."
              />
              <Prose
                hi="Naam nahi maloom tha, phir bhi kuch tay ho gaya tha—ek khamosh iqraar, bina kisi ehad ke. Har roz, class ke baad, hum dono usi chhat ki taraf khinche chale jaate—jaise wo jagah sirf hamare liye banai gayi ho."
                en="I didn't even know her name, and yet something had been decided — a silent agreement, without any promise. Every day after class, we found ourselves drawn to that same rooftop, as if the place had been built just for us."
              />
            </div>
            
            <Sher
              hi={[
                "Kuch rishtey naam ke mohtaaj nahi hote,",
                "bass nazrein milti hain, aur kahani likhi jaati hai."
              ]}
              en={[
                "Some bonds don't need a name,",
                "eyes meet, and the story writes itself."
              ]}
            />
          </ActSection>

          {/* ACT II */}
          <ActSection id="act-ii">
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-12 text-primary/80">II. Ek Mazaak Ya Naseeb?</h2>
            
            <Sher
              hi={[
                "Zindagi bhi kaisi shayar hai, mazaak mein bhi sach likh jaati hai...",
                "Hum toh haste hue ek khel khel rahe the, aur taqdeer khamoshi se usay nikaah bana rahi thi."
              ]}
              en={[
                "Life is such a poet — it writes the truth even in jest...",
                "We were playing a game, laughing, and fate was quietly turning it into a vow."
              ]}
            />
            
            <div className="space-y-8">
              <Prose
                hi="Ek hafte baad, is khamosh rishte ne ek ajeeb aur khoobsurat mod liya. Reshma ne mazaak mein khud ko Kazi bana liya, aur haste-khelte hamara ek &quot;Nikah&quot; karwa diya—kagaz pe dastkhat, chehron pe muskurahatein, aur maine usay ek chhota sa tohfa diya is mazaak ko sachai ki tarah mehfooz karne ke liye. Us din ke baad, wo meri &quot;Ninja&quot; ban gayi."
                en="A week later, this quiet connection took a strange and beautiful turn. Reshma playfully appointed herself the Kazi, and laughing, had us &quot;married&quot; — signatures on paper, smiles on faces, and I gave her a small gift to preserve this joke as if it were real. From that day forward, she became my &quot;Ninja.&quot;"
              />
              <Prose
                hi="Phir Suchi Mam ne, jo khud farishton jaisi thi, hamari classes ek kar di. Yaad hai wo din jab unhone mujhe poori class ke saamne bulaya, aur main Ninja ki aankhon mein kho kar poora bhool gaya ki bolna kya tha. Jab unhone poocha ki main itni shiddat se kyun aata hoon, toh be-ikhtiyaar keh diya—&quot;Because I love you na, Mam!&quot; Poori class hansi mein doob gayi, magar meri nazrein sirf ek hi soorat par thi."
                en="Then Suchi Ma'am — who was angelic in her own way — merged our classes. I remember the day she called me up in front of everyone, and I lost myself so completely in Ninja's eyes that I forgot what I was supposed to say. When Ma'am asked why I came with such devotion, I blurted out — &quot;Because I love you na, Ma'am!&quot; The whole class dissolved into laughter, but my eyes were only on one face."
              />
              <Prose
                hi="&quot;Bolo mere Hatodi,&quot; usne kaha—aur us lehje mein, us Tamil lehje ki mithaas mein, jaise usne mujhe hamesha ke liye apna naam de diya."
                en="&quot;Bolo mere Hatodi,&quot; she said — and in that voice, that sweetness of her Tamil accent, it was as if she gave me a name I would carry forever."
              />
            </div>
            
            <Sher
              hi={[
                "Kabhi kabhi ek naam,",
                "ek poori kahani ban jaata hai."
              ]}
              en={[
                "Sometimes a single name",
                "becomes an entire story."
              ]}
            />
          </ActSection>

          {/* ACT III */}
          <ActSection id="act-iii">
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-12 text-primary/80">III. 9th February 2026</h2>
            
            <Sher
              hi={[
                "Mohabbat kabhi ailaan nahi maangti, bass ek waqt maangti hai jo thehar jaye...",
                "Aur humne wo waqt dhoond liya tha, ek gaane ki tarah jo bas hamare liye bana ho."
              ]}
              en={[
                "Love never demands a declaration — only a moment that stops...",
                "And we had found that moment, like a song written only for us."
              ]}
            />
            
            <div className="space-y-8">
              <Prose
                hi="Din guzarte gaye, aur har din pehle se zyada haseen hota gaya. Hum kabhi alag nahi hote—Manasa Mam ki class ho, Hemant Sir ka lecture, ya Poojitha Mam ka session, hum hamesha ek sath dikhte. Wo mujh mein kuch is tarah khoyi rehti ki shaam ke kai ghante sirf meri baaton mein guzar jaate. Gaane hamari zubaan ban gaye the—&quot;Tera Mera Pyar Amar&quot; gungunati, aur &quot;Hafiz Hafiz&quot; se lekar &quot;Appadi Podu&quot; tak, hamari duniya ek hi dhun mein dhal gayi thi. Uske ghar walon ko bhi mere baare mein pata chal gaya tha, aur ajeeb baat—unhe bhi main pasand aa gaya. Lagta tha jaise kuch bhi kabhi toot nahi sakta."
                en="Days passed, and each one became more beautiful than the last. We were inseparable — Manasa Ma'am's class, Hemant Sir's lectures, Poojitha Ma'am's sessions — we were always together. She would lose herself in me so completely that entire evenings would pass in only my words. Songs became our language — she would hum &quot;Tera Mera Pyar Amar,&quot; and from &quot;Hafiz Hafiz&quot; to &quot;Appadi Podu,&quot; our world had tuned itself to a single melody. Even her family came to know about me — and strangely, they liked me too. It felt as though nothing could ever break."
              />
              
              <div className="flex flex-wrap gap-2 my-6">
                <SongButton title="Tera Mera Pyar Amar" url="https://www.youtube.com/results?search_query=Tera+Mera+Pyar+Amar" />
                <SongButton title="Hafiz Hafiz" url="https://www.youtube.com/results?search_query=Hafiz+Hafiz+song" />
                <SongButton title="Appadi Podu" url="https://www.youtube.com/results?search_query=Appadi+Podu+song" />
              </div>
              
              <Prose
                hi="Phir aayi 9 February, 2026—Valentine's week ka wo din, jab Shafiya (Shaff) ki khamosh madad se, Ninja ne mera haath thaam kar mujhse iqraar kiya. Shaff wahi khadi thi, mere sabse haseen lamhe ki gawaah ban kar. Tab jaakar mujhe uska asli naam pata chala—Mubeen Taj. Wo Laila ki tarah khoobsurat thi, aur utni hi be-panah mohabbat karne wali bhi. Agar main kabhi Shaff ke sath waqt bitata, toh wo bachon ki tarah ro padti—uska darr, kho dene ka darr, itna gehra tha."
                en="Then came 9th February 2026 — that day in Valentine's week when, with Shafiya (Shaff)'s quiet help, Ninja took my hand and confessed. Shaff stood witness to the most beautiful moment of my life. And that was when I finally learned her real name — Mubeen Taj. She was as beautiful as Laila, and loved just as boundlessly. If I ever spent time with Shaff, she would cry like a child — her fear, the fear of losing, ran that deep."
              />
            </div>
            
            <Sher
              hi={[
                "Kuch log darte nahi khone se,",
                "wo darte hain us khushi se, jo unhe pehli baar mili ho."
              ]}
              en={[
                "Some people don't fear losing —",
                "they fear the happiness that found them for the very first time."
              ]}
            />
          </ActSection>
          
          {/* ACT III.5 */}
          <ActSection id="act-iii-half" className="border-t border-accent/10">
            <h2 className="font-serif text-2xl md:text-3xl italic mb-12 text-accent/80">Chhoti Chhoti Yaadein</h2>
            
            <Sher
              hi={[
                "Chhoti si baatein bhi kabhi, poori zindagi ban jaati hain...",
                "Ek hug ki aadat, ek haath ka saath, aur ek raah jo roz ek jaisi thi, magar kabhi boring nahi lagi."
              ]}
              en={[
                "Small things sometimes become an entire life...",
                "A habit of hugs, a hand that held on, a road walked the same way every day that never once felt ordinary."
              ]}
            />
            
            <div className="space-y-8">
              <Prose
                hi="Main poora shakahari tha, magar Ninja ko chicken biryani se ishq tha—chicken se bani har cheez uski jaan thi. Roz uske PG tak chhodne jaana, aur ant mein ek hug—shayad mere din ka sabse haseen lamha yahi tha. Ye itni aadat ban gayi thi ki iske bina din adhoora lagta—sirf mujhe nahi, usay bhi. Wo hamesha mera haath thaame rakhti, kabhi chhodti nahi, kehti ki bas aise hi rehna hai hamesha. Phir ek din, galti se, bina hug kiye chala gaya. Agle poore din usne mujhse baat nahi ki. Shayad 13 February thi wo."
                en="I was completely vegetarian, but Ninja was deeply in love with chicken biryani — anything made with chicken was her life. Dropping her off at her PG every day, and that hug at the end — perhaps that was the most beautiful moment of my day. It had become such a habit that without it the day felt incomplete — not just for me, but for her too. She would always hold my hand and never let go, saying she wanted it to stay like this forever. Then one day, by accident, I left without the hug. She didn't speak to me the entire next day. That might have been February 13th."
              />
              <Prose
                hi="Ek shaam, street food khaate waqt, ek pyari si bachi mili—Jyoti. Wo bas mujhse hi jud gayi, aur mujhe &quot;Jyoti Bhoot&quot; naam de diya. Us din ka har lamha khoobsurat tha. Agle din, main aur Ninja uske ghar gaye, jahan uski do behnein—Sarita aur Sanu Di, jo Nepal se thi—humse mili, aur humne bahut acha waqt sath bitaya."
                en="One evening, while eating street food, we met a sweet little girl named Jyoti. She attached herself to me immediately, and gave me the name &quot;Jyoti Bhoot.&quot; Every moment of that day was beautiful. The next day, Ninja and I visited her home, where her two sisters — Sarita and Sanu Di, who was from Nepal — welcomed us warmly, and we spent wonderful time together."
              />
              <Prose
                hi="Ek din Ninja mujhe apne haathon se khila rahi thi. Maine kaha, &quot;Ye bachpana kyun?&quot; Usne bas itna kaha—&quot;Kisi ko mat dekho, kisi ki mat suno.&quot; Shayad wo sach kehti thi. Uska jeene ka andaaz hi aisa tha—poora, sacha, har lamhe mein zinda."
                en="One day, Ninja was feeding me with her own hands. I said, &quot;Why are you being so childish?&quot; She simply replied — &quot;Don't look at anyone, don't listen to anyone.&quot; Perhaps she was right. That was just her way of living — fully, truthfully, alive in every moment."
              />
              <Prose
                hi="Ek din mujhe ek dawai nahi mil rahi thi, poora ilaka chhaan maara, phir bhi nahi mili. Uska call bhi nahi utha paaya. Shaam paanch baje jab maine call kiya, usne poocha ki phone kyun nahi uthaya. Maine bataya—dawai dhoondhne gaya tha, nahi mili. Usne call kaat diya—aur bina bataye, khud paidal taqreeban 9 kilometer chal kar wo dawai le aayi. Raaste mein gir bhi gayi, ghutne mein chot lagi. Phir mujhe bulaya, aakar de gayi. Pata nahi kyun, magar Ninja meri sabse gehri rifaqat thi, meri zindagi ki roshni. Wo hamesha kehti—&quot;Kahin door jaana hai, jahan bas Ninja aur Hatodi ho.&quot; Ab pata nahi wo kahan hai."
                en="One day I couldn't find a medicine. I searched the entire area, but found nothing. I couldn't pick up her call either. When I called back at five in the evening, she asked why I hadn't answered. I told her — I had gone looking for the medicine and couldn't find it. She hung up — and without saying a word, walked nearly 9 kilometers on foot and brought it herself. She fell on the way, and her knee was injured. Then she called me, came, and handed it over. I don't know why, but Ninja was my deepest companionship, the light of my life. She always used to say — &quot;I want to go somewhere far, where it's just Ninja and Hatodi.&quot; Now I don't know where she is."
              />
            </div>
            
            <Sher
              hi={[
                "Kuch log itna dete hain,",
                "ke unke jaane ke baad bhi, unka diya hua khatam nahi hota."
              ]}
              en={[
                "Some people give so much",
                "that even after they leave, what they gave never runs out."
              ]}
            />
          </ActSection>

          {/* VISUAL BREAK */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-muted to-transparent my-12" />

          {/* ACT IV */}
          <ActSection id="act-iv" className="text-muted-foreground transition-colors duration-1000">
            <GlitchTitle text="IV. TRAIN KA WO AAKHRI CALL" className="mb-12 text-slate-300" />
            
            <div className="opacity-90">
              <Sher
                hi={[
                  "Kuch calls aise hote hain, jo katne ke baad bhi kabhi khatam nahi hote...",
                  "Wo bajte rehte hain kaano mein, saalon tak, khamoshi ki tarah."
                ]}
                en={[
                  "Some calls never truly end even after they disconnect...",
                  "They keep ringing in the ears, for years, like silence."
                ]}
              />
            </div>
            
            <div className="space-y-8 opacity-80 text-slate-300">
              <Prose
                hi="Phir aaya wo weekend jisne sab kuch bikhra diya. Mubeen train pakad kar apne ghar, Tamil Nadu ja rahi thi. Patriyon ki wo lagataar aawaz hamari aakhri baatcheet ka background sur ban gayi thi. Uska call aaya—magar is baar wo Hebbal wali hasti-khelti ladki nahi thi. Uski jagah ek aasi aawaz thi jo dahshat aur aansuon mein poori tarah doobi hui thi."
                en="Then came the weekend that scattered everything. Mubeen had boarded a train heading home to Tamil Nadu. The continuous clatter of the tracks became the background score of our last conversation. Her call came — but this time, it was not the laughing, playful girl from Hebbal. In her place was a voice completely submerged in terror and tears."
              />
              <Prose
                hi="Train ke shor ke beech, usne rote hue kuch kaha jo aaj bhi meri neendon mein goonjta hai—uske gharwalon ko sab pata chal gaya tha, aur usay darr tha ke wo log usay maar dalenge. Isse pehle ki main kuch samajh pata, isse pehle ki main pooch pata wo kahan hai, ya usay bachane ka wada kar pata—line khamosh ho gayi. Hamesha ke liye."
                en="Amid the noise of the train, she said something through her sobs that still echoes in my sleep — her family had found out everything, and she was afraid they would kill her. Before I could understand, before I could ask where she was, before I could make any promise to protect her — the line went silent. Forever."
              />
            </div>
            
            <div className="opacity-70 mt-12 text-slate-400">
              <Sher
                hi={[
                  "Kuch aawazein khatam nahi hoti,",
                  "bas gum ho jaati hain, kisi anjaan station ki taraf."
                ]}
                en={[
                  "Some voices don't end —",
                  "they just disappear, toward some unknown station."
                ]}
              />
            </div>
          </ActSection>

          {/* EPILOGUE */}
          <ActSection id="epilogue" className="min-h-[80vh] flex flex-col justify-center text-slate-500 opacity-60">
            <h2 className="font-serif text-2xl md:text-4xl mb-12 uppercase tracking-widest text-center opacity-50">Epilogue</h2>
            
            <Sher
              hi={[
                "Kahaniyan khatam nahi hoti hain, bas kahne wale thak jaate hain...",
                "Ye kahani bhi khatam nahi hui, bas iski agli line kabhi likhi nahi gayi."
              ]}
              en={[
                "Stories don't end — it's just the tellers who tire...",
                "This one didn't end either. Its next line was simply never written."
              ]}
            />
            
            <div className="space-y-8 my-16 opacity-80 text-center">
              <Prose
                hi="Mahine guzar gaye us raat ke baad. Qspiders aaj bhi wahi hai, Hebbal ki sadkein aaj bhi bhari rehti hain, aur wo chhat bhi apni jagah khadi hai. Magar meri Ninja is adhoori kahani ke panno mein kahin kho gayi hai."
                en="Months have passed since that night. Qspiders is still there, Hebbal's roads are still full, and that rooftop still stands in its place. But my Ninja has gotten lost somewhere in the pages of this unfinished story."
              />
              <Prose
                hi="Aaj bhi hawaon mein uski aawaz ka wo tharrata hua goonj baaki hai, jo uske Hatodi ko is khamoshi mein akela chhod gaya—ek aise signal ki talaash mein, jo shayad ab kabhi wapas na aaye."
                en="Even now, in the wind, there remains the trembling echo of her voice — the one that left her Hatodi alone in this silence, searching for a signal that may never come back."
              />
            </div>
            
            <Sher
              hi={[
                "Kuch log signal nahi hote, wo khud ek poora aasman hote hain...",
                "aur jab wo kho jaate hain, hum sirf static sunte reh jaate hain, umar bhar."
              ]}
              en={[
                "Some people are not signals — they are the entire sky...",
                "And when they are lost, all we hear is static, for the rest of our lives."
              ]}
            />
          </ActSection>
          
          <footer className="py-24 px-6 text-center text-xs font-sans text-muted-foreground/40 max-w-lg mx-auto opacity-50">
            This page is a personal creative narrative — a love story told in the spirit of Urdu shayari, honoring real moments between real people. Names are used with love and care. This is not journalism; it is memory shaped into poetry.
          </footer>

        </main>
      </div>
    </LanguageProvider>
  );
}
