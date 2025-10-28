function Header() {
  try {
    return (
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                <div className="icon-cpu text-xl text-white"></div>
              </div>
              <span className="text-xl font-bold text-[var(--text-primary)]">Kiber Ta'lim</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Bosh sahifa</a>
              <a href="#categories" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Kategoriyalar</a>
              <a href="#features" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Xususiyatlar</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="btn-secondary">Kirish</button>
              <button className="btn-primary">Ro'yxatdan o'tish</button>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}