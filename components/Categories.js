function Categories() {
  try {
    const categories = [
      { name: 'Dasturlash', icon: 'code', count: 45, color: 'bg-blue-500' },
      { name: 'Tarmoq', icon: 'network', count: 32, color: 'bg-green-500' },
      { name: 'Kiberhavfsizlik', icon: 'shield', count: 28, color: 'bg-red-500' },
      { name: 'Ma\'lumotlar bazasi', icon: 'database', count: 24, color: 'bg-purple-500' },
      { name: 'DevOps', icon: 'git-branch', count: 18, color: 'bg-orange-500' },
      { name: 'Cloud Computing', icon: 'cloud', count: 21, color: 'bg-cyan-500' }
    ];

    return (
      <section id="categories" className="py-20 bg-white" data-name="categories" data-file="components/Categories.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">Test Kategoriyalari</h2>
            <p className="text-xl text-[var(--text-secondary)]">O'zingizga mos yo'nalishni tanlang</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[var(--primary-color)] hover:shadow-lg transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 ${category.color} rounded-lg flex items-center justify-center`}>
                    <div className={`icon-${category.icon} text-2xl text-white`}></div>
                  </div>
                  <span className="bg-blue-50 text-[var(--primary-color)] px-3 py-1 rounded-full text-sm font-semibold">
                    {category.count} test
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{category.name}</h3>
                <p className="text-[var(--text-secondary)] text-sm mb-4">
                  Professional darajadagi testlar
                </p>
                <button className="text-[var(--primary-color)] font-semibold flex items-center space-x-2 hover:space-x-3 transition-all">
                  <span>Testlarni ko'rish</span>
                  <div className="icon-arrow-right text-sm"></div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Categories component error:', error);
    return null;
  }
}