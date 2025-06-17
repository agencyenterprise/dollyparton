
import React, { useEffect, useState } from 'react';
import { BarbieVisualization } from '../components/BarbieVisualization';
import { ScrollProgress } from '../components/ScrollProgress';

const Index = () => {
  const [scrollY, setScrollY] = useState(0);
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleResize = () => setWindowHeight(window.innerHeight);
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const getOpacity = (start: number, end: number) => {
    const progress = Math.max(0, Math.min(1, (scrollY - start) / (end - start)));
    return progress;
  };

  return (
    <div className="relative overflow-x-hidden">
      <ScrollProgress />
      
      {/* Barbie Section - Redesigned Layout */}
      <div className="bg-gradient-to-br from-pink-400 via-purple-400 to-cyan-400 text-white">
        {/* Hero Section - Diagonal Split Layout */}
        <section className="min-h-screen relative overflow-hidden">
          <div className="absolute inset-0">
            <BarbieVisualization scrollProgress={scrollY / (windowHeight * 2)} />
          </div>
          
          {/* Diagonal background split */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-transparent transform skew-y-3 origin-top-left"></div>
          
          <div className="relative z-10 h-screen flex">
            {/* Left side - Title */}
            <div className="w-1/2 flex items-center justify-center pl-16">
              <div className="text-left">
                <h1 className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg leading-tight">
                  Doll Y<br />Part On
                </h1>
                <div className="mt-8 w-24 h-1 bg-gradient-to-r from-yellow-300 to-pink-300"></div>
              </div>
            </div>
            
            {/* Right side - Subtitle */}
            <div className="w-1/2 flex items-end justify-center pb-32 pr-16">
              <p className="text-2xl md:text-3xl text-pink-100 leading-relaxed font-light text-right max-w-md">
                An impeccably crafted joke vs. my boyfriend's sanity
              </p>
            </div>
          </div>
        </section>

        {/* Disagreement Section - Side Panel Layout */}
        <section className="h-screen relative flex">
          <div className="w-2/3 flex items-center justify-center px-16">
            <div 
              className="transform transition-all duration-1000"
              style={{ 
                opacity: getOpacity(windowHeight * 0.5, windowHeight * 1),
                transform: `translateX(${Math.max(0, windowHeight * 0.8 - scrollY) * 0.05}px)`
              }}
            >
              <p className="text-4xl md:text-5xl leading-relaxed font-light text-pink-50">
                I have many{' '}
                <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent font-bold">
                  disagreements
                </span>{' '}
                with my boyfriend, but this lands as one of the{' '}
                <span className="text-purple-200 font-bold">most aggravating</span>{' '}
                of them all.
              </p>
            </div>
          </div>
          
          <div className="w-1/3 relative">
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-30"
              style={{ transform: `translate(-50%, -50%) scale(${0.8 + scrollY * 0.0001})` }}
            >
              <div className="text-9xl">💅</div>
            </div>
          </div>
        </section>

        {/* Backstory Section - Offset Cards Layout */}
        <section className="min-h-screen py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-12 gap-8 items-center">
              <div className="col-span-1"></div>
              <div 
                className="col-span-6 bg-white/10 backdrop-blur-sm rounded-3xl p-12 transform transition-all duration-1000"
                style={{ 
                  opacity: getOpacity(windowHeight * 1.5, windowHeight * 2),
                  transform: `translateY(${Math.max(0, windowHeight * 1.8 - scrollY) * 0.08}px) rotate(-2deg)`
                }}
              >
                <h3 className="text-3xl font-bold text-cyan-200 mb-6">Backstory:</h3>
                <p className="text-xl leading-relaxed text-pink-50">
                  He watches this YouTube channel that does fake trailers for upcoming movies and one of their shticks is coming up with fake clever movie names.
                </p>
              </div>
              <div className="col-span-5 flex justify-center">
                <div className="text-8xl opacity-20">📺</div>
              </div>
            </div>
            
            <div className="grid grid-cols-12 gap-8 items-center mt-16">
              <div className="col-span-4 flex justify-center">
                <div className="text-8xl opacity-20">🎬</div>
              </div>
              <div 
                className="col-span-7 bg-white/10 backdrop-blur-sm rounded-3xl p-12 transform transition-all duration-1000"
                style={{ 
                  opacity: Math.max(0.9, getOpacity(windowHeight * 1.8, windowHeight * 2.2)),
                  transform: `translateY(${Math.max(0, windowHeight * 2.1 - scrollY) * 0.08}px) rotate(2deg)`
                }}
              >
                <p className="text-xl leading-relaxed text-white">
                  I saw one of the videos and thought that the names weren't that funny. For{' '}
                  <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent font-bold">
                    Barbie
                  </span>, the titles they came up with were "Guys and Dolls" and "Toy Meets World". My boyfriend{' '}
                  <span className="text-yellow-200 font-bold">challenged me to do better</span>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The Joke Creation - Circular Layout */}
        <section className="h-screen relative flex items-center justify-center">
          <div className="relative w-96 h-96">
            {/* Central joke */}
            <div 
              className="absolute inset-0 flex items-center justify-center"
              style={{ 
                opacity: getOpacity(windowHeight * 2.2, windowHeight * 2.8),
                transform: `scale(${0.8 + getOpacity(windowHeight * 2.2, windowHeight * 2.8) * 0.2})`
              }}
            >
              <div className="text-center bg-white/20 backdrop-blur-sm rounded-full p-8 w-80 h-80 flex flex-col items-center justify-center">
                <div className="text-4xl bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent font-bold">
                  Doll Y Part On
                </div>
                <div className="text-sm text-pink-200 mt-2">
                  ("y" as in Spanish for "and"!)
                </div>
              </div>
            </div>
            
            {/* Orbiting elements */}
            <div 
              className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8"
              style={{ transform: `translate(-50%, -2rem) rotate(${scrollY * 0.1}deg)` }}
            >
              <div className="text-4xl">🩺</div>
            </div>
            <div 
              className="absolute bottom-0 right-0 transform translate-x-4 translate-y-4"
              style={{ transform: `translate(1rem, 1rem) rotate(${-scrollY * 0.1}deg)` }}
            >
              <div className="text-4xl">💡</div>
            </div>
            <div 
              className="absolute top-1/2 left-0 transform -translate-x-8 -translate-y-1/2"
              style={{ transform: `translate(-2rem, -50%) rotate(${scrollY * 0.15}deg)` }}
            >
              <div className="text-4xl">🎭</div>
            </div>
          </div>
          
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 max-w-2xl text-center">
            <p className="text-lg text-pink-200">
              For those who haven't watched it yet (do you live under a rock?), Barbie goes to a gynecologist at the end of the movie.
              Thus, after thinking about it for 5 minutes, I came up with...
            </p>
          </div>
        </section>

        {/* The Obsession - Zigzag Layout */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-8">
            <div className="space-y-32">
              <div 
                className="flex items-center"
                style={{ 
                  opacity: getOpacity(windowHeight * 2.8, windowHeight * 3.2),
                  transform: `translateX(${Math.max(0, windowHeight * 3 - scrollY) * 0.1}px)`
                }}
              >
                <div className="w-1/2 pr-16">
                  <p className="text-3xl leading-relaxed text-pink-50">
                    I think the name I came up with is{' '}
                    <span className="text-yellow-200 font-bold text-4xl">hilarious</span>. 
                    I say it to myself all the time:
                  </p>
                </div>
                <div className="w-1/2 text-center">
                  <div className="text-6xl mb-4">🚿</div>
                  <p className="text-xl text-cyan-200">in the shower</p>
                </div>
              </div>
              
              <div 
                className="flex items-center flex-row-reverse"
                style={{ 
                  opacity: getOpacity(windowHeight * 3.1, windowHeight * 3.5),
                  transform: `translateX(${Math.min(0, windowHeight * 3.3 - scrollY) * -0.1}px)`
                }}
              >
                <div className="w-1/2 pl-16">
                  <div className="text-6xl mb-4 text-center">🚗</div>
                  <p className="text-xl text-purple-200 text-center">driving on the freeway</p>
                </div>
                <div className="w-1/2 pr-16">
                  <p className="text-3xl leading-relaxed text-pink-50 text-right">
                    <span className="text-2xl italic block mb-4">"Doll Y Part On."</span>
                    I whisper to myself.
                  </p>
                </div>
              </div>
              
              <div 
                className="flex items-center"
                style={{ 
                  opacity: getOpacity(windowHeight * 3.4, windowHeight * 3.8),
                  transform: `translateX(${Math.max(0, windowHeight * 3.6 - scrollY) * 0.1}px)`
                }}
              >
                <div className="w-1/2 pr-16">
                  <p className="text-3xl leading-relaxed text-pink-50">
                    Then as though with those words I've summoned a spirit, a{' '}
                    <span className="text-yellow-200 font-bold">maniacal laugh</span> bursts out of me.
                  </p>
                </div>
                <div className="w-1/2 text-center">
                  <div className="text-6xl mb-4">📚</div>
                  <p className="text-xl text-pink-200">in the middle of a good book</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Disagreement - Split Screen */}
        <section className="h-screen flex">
          <div className="w-1/2 bg-gradient-to-br from-pink-600/30 to-purple-600/30 flex items-center justify-center p-16">
            <div 
              className="text-center"
              style={{ 
                opacity: getOpacity(windowHeight * 3.8, windowHeight * 4.2),
                transform: `translateY(${Math.max(0, windowHeight * 4 - scrollY) * 0.1}px)`
              }}
            >
              <div className="text-8xl mb-8">💋</div>
              <h3 className="text-3xl font-bold text-purple-200 mb-6">The Problem</h3>
              <p className="text-xl leading-relaxed text-pink-50">
                My boyfriend doesn't agree with my assessment of hilarity. We're not aligned and it doesn't help when I would whisper it when we're in the middle of{' '}
                <span className="text-pink-200 font-bold">kissing</span>.
              </p>
            </div>
          </div>
          
          <div className="w-1/2 bg-gradient-to-bl from-cyan-600/30 to-pink-600/30 flex items-center justify-center p-16">
            <div 
              className="text-center"
              style={{ 
                opacity: getOpacity(windowHeight * 4.1, windowHeight * 4.5),
                transform: `translateY(${Math.max(0, windowHeight * 4.3 - scrollY) * 0.1}px)`
              }}
            >
              <div className="text-8xl mb-8">🧠</div>
              <h3 className="text-3xl font-bold text-cyan-200 mb-6">My Defense</h3>
              <p className="text-xl leading-relaxed text-pink-50">
                He accuses me of killing the mood and I would say that it's clear that he's not a{' '}
                <span className="bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent font-bold">
                  sapiosexual
                </span>{' '}
                because that is a good and well crafted joke.
              </p>
            </div>
          </div>
        </section>

        {/* Resolution - Full Width Banner */}
        <section className="py-32 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20">
          <div className="max-w-5xl mx-auto text-center px-8">
            <div 
              className="transform transition-all duration-1000"
              style={{ 
                opacity: getOpacity(windowHeight * 4.5, windowHeight * 5),
                transform: `scale(${0.9 + getOpacity(windowHeight * 4.5, windowHeight * 5) * 0.1})`
              }}
            >
              <div className="text-9xl mb-8 opacity-20">💖</div>
              <p className="text-3xl md:text-4xl leading-relaxed font-light text-pink-50">
                In the end though, he{' '}
                <span className="text-yellow-200 font-bold">tolerates</span> my sense of humor and I tolerate his reference to{' '}
                <span className="text-cyan-200 font-bold">Gossip Girl</span> as{' '}
                <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent font-bold text-5xl block mt-4">
                  "Go Piss Girl"
                </span>{' '}
                <span className="block mt-4">so it all{' '}
                <span className="text-pink-200 font-bold">evens out</span>.</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
