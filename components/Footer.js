function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-cpu text-xl text-white"></div>
                </div>
                <span className="text-xl font-bold">Kiber Ta'lim</span>
              </div>
              <p className="text-gray-400 text-sm">
                IT sohasida bilimingizni oshirish uchun eng yaxshi test platformasi
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Platformangiz</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Bosh sahifa</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Testlar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Natijalar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sertifikatlar</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Yordam</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Qo'llab-quvvatlash</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Aloqa</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shartlar</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Bog'lanish</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[var(--primary-color)] transition-colors">
                  <div className="icon-mail text-lg"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[var(--primary-color)] transition-colors">
                  <div className="icon-phone text-lg"></div>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Kiber Ta'lim. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}