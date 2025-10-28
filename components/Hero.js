function Hero() {
  try {
    return (
      <section id="home" className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-[var(--text-primary)] mb-6">
                IT Bilimingizni Sinab Ko'ring
              </h1>
              <p className="text-xl text-[var(--text-secondary)] mb-8">
                Dasturlash, tarmoq, kiberhavfsizlik va boshqa IT yo'nalishlarda professional testlar orqali o'z darajangizni aniqlang.
              </p>
              <div className="flex space-x-4">
                <button className="btn-primary flex items-center space-x-2">
                  <span>Testni boshlash</span>
                  <div className="icon-arrow-right text-lg"></div>
                </button>
                <button className="btn-secondary">Ko'proq bilish</button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <div className="icon-code text-xl text-[var(--primary-color)]"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)]">JavaScript Test</h3>
                      <p className="text-sm text-[var(--text-secondary)]">50 ta savol</p>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-[var(--secondary-color)]">85%</div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">O'rtacha natija</span>
                    <span className="font-semibold">72%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-[var(--secondary-color)] h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}