function Features() {
  try {
    const features = [
      {
        icon: 'chart-bar',
        title: 'Natijalarni tahlil qilish',
        description: 'Testdan keyingi batafsil tahlil va statistika'
      },
      {
        icon: 'clock',
        title: 'Real vaqt rejimida',
        description: 'Haqiqiy imtihon sharoitida test topshiring'
      },
      {
        icon: 'award',
        title: 'Sertifikatlar',
        description: 'Muvaffaqiyatli tugatgan testlar uchun sertifikat'
      },
      {
        icon: 'users',
        title: 'Jamoaviy o\'rganish',
        description: 'Boshqa foydalanuvchilar bilan raqobatlashing'
      }
    ];

    return (
      <section id="features" className="py-20 bg-[var(--bg-light)]" data-name="features" data-file="components/Features.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">Platformaning Xususiyatlari</h2>
            <p className="text-xl text-[var(--text-secondary)]">Sizning muvaffaqiyatingiz uchun barcha imkoniyatlar</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className={`icon-${feature.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">{feature.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}