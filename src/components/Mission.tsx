import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Mission() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto space-y-12">
      {/* Main Mission Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative glass-card p-6 md:p-12 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img 
            src="https://sheunbinds-1401308004.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Website/Homepage/RecentEvents/OurMission-background.png" 
            alt="Mission Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl md:text-4xl text-brand-green">Our Mission</h2>
          <div className="space-y-4 text-brand-green/90 leading-relaxed max-w-4xl text-sm md:text-base">
            <p>
              <span className="italic font-semibold">She Unbinds</span> is a non-profit organization, addresses the unseen realities — the systemic neglect faced by girls and women born with <span className="font-bold">CAFTR</span> (Congenital Anomalies of the Female Reproductive Tract), including <span className="font-bold">MRKH syndrome</span> (vaginal and uterine agenesis) that is impacting nearly one million women globally.
            </p>
            <p>
              Guided by this mission, we integrate medical innovation with social support to accompany girls and women through the (re)construction and holistic healing of their intimate bodies — nurturing wholeness, agency, and fulfillment.
            </p>
            <p>
              By breaking the medical, social, and cultural silences surrounding these conditions, we strive to ensure equitable access to care and to uphold{' '}
              <span className="relative inline-block">
                <a 
                  href="https://www.ippf.org/resource/sexual-rights-ippf-declaration"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="underline decoration-brand-green/30 underline-offset-4 cursor-pointer hover:text-brand-green transition-colors"
                >
                  bodily autonomy, sexual dignity, and pleasure
                </a>
                
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 w-64 md:w-80 p-3 rounded-lg shadow-xl text-xs pointer-events-none"
                      style={{ backgroundColor: '#C5E790' }}
                    >
                      <p style={{ color: '#EA5514' }} className="font-medium leading-tight">
                        “Sexual Rights: An IPPF Declaration.” IPPF, 25 May 2011, www.ippf.org/resource/sexual-rights-ippf-declaration.
                      </p>
                      {/* Tooltip Arrow */}
                      <div 
                        className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent"
                        style={{ borderTopColor: '#C5E790' }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </span>{' '}
              as fundamental human rights.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Two Column Section */}
      <div className="grid md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10 relative overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img 
              src="https://sheunbinds-1401308004.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Website/Homepage/RecentEvents/OurMissonandValues-background1.png" 
              alt="Autonomy Background" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 space-y-6">
            <h3 className="text-3xl text-brand-green">Bodily Autonomy</h3>
            <div className="space-y-4 text-sm leading-relaxed">
              <p>We believe every individual has the sovereign right to make decisions about their own body— free from misinformation, shame, stigma, or control.</p>
              <p>This includes the right to accurate information, to consent or refuse, and to shape one's own bodily future.</p>
              <p>At <span className="italic">She Unbinds</span>, we center this principle in everything we do—whether working with medical institutions that provide treatments, social organizations that defend women's rights, or communities who have experienced medical neglect or cultural silencing.</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10 relative overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img 
              src="https://sheunbinds-1401308004.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Website/Homepage/RecentEvents/OurMissonandValues-background2.png" 
              alt="Dignity Background" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 space-y-6">
            <h3 className="text-3xl text-brand-green">Sexual Dignity and Pleasure</h3>
            <div className="space-y-4 text-sm leading-relaxed">
              <p>In 2008, the International Planned Parenthood Federation (IPPF) made history by declaring sexual pleasure a human right — a shift that broke through the narrow framing of sexuality in the context of reproduction, safety or protection from violence.</p>
              <p><span className="italic">She Unbinds</span> carries that torch forward by upholding sexual dignity and pleasure not as an indulgence, but as essential expressions of personhood.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
